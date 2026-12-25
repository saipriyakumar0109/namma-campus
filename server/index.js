import path from 'node:path'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from './db.js'
import session from './session.js'
import complaints from './complaints.js'
import staff from './staff.js'
import admin from './admin.js'
import categories from './categories.js'
import voice from './voice.js'

const app = express()
const PORT = process.env.PORT || 5000

app.set('trust proxy', 1)
app.use(express.json())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: { message: 'Too many attempts. Try again in 15 minutes.' },
})
app.use(['/api/auth/login', '/api/auth/register', '/api/auth/password'], limiter)

app.use(session)
app.use(complaints)
app.use(staff)
app.use(admin)
app.use(categories)
app.use(voice)

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body || {}

  if (typeof name !== 'string' || !name.trim() || name.length > 100) {
    return res.status(400).json({ message: 'Enter a valid name.' })
  }
  if (typeof email !== 'string' || !email.includes('@') || email.length > 255) {
    return res.status(400).json({ message: 'Enter a valid email.' })
  }
  if (typeof password !== 'string' || password.length < 8 || password.length > 72) {
    return res.status(400).json({ message: 'Password must be 8 to 72 characters.' })
  }

  try {
    const hash = await bcrypt.hash(password, 10)
    await pool.query('INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)', [
      name.trim(),
      email.trim().toLowerCase(),
      hash,
    ])
    res.status(201).json({ message: 'Account created successfully.' })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ message: 'This email is already registered.' })
    }
    console.error(error.message)
    res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {}

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Enter your email and password.' })
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email.trim().toLowerCase()])
    const user = result.rows[0]
    const correct = user && (await bcrypt.compare(password, user.password_hash))

    if (!correct || !user.is_active) {
      return res.status(401).json({ message: 'Incorrect email or password.' })
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2h' })
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000,
    })
    res.json({ role: user.role })
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
})

app.use('/api', (req, res) => res.status(404).json({ message: 'Not found.' }))

const dist = path.join(import.meta.dirname, '../client/dist')
app.use(express.static(dist))
app.get('/{*splat}', (req, res) => res.sendFile(path.join(dist, 'index.html')))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})