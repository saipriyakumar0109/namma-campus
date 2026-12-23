import express from 'express'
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
const PORT = 5000

app.use(express.json())
app.use(session)
app.use(voice)
app.use(complaints)
app.use(staff)
app.use(admin)
app.use(categories)

app.get('/api/health', (req, res) => {
  res.json({ message: 'Namma Campus server is running' })
})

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
    const passwordHash = await bcrypt.hash(password, 10)

    await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)',
      [name.trim(), email.trim().toLowerCase(), passwordHash]
    )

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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})