import express from 'express'
import bcrypt from 'bcryptjs'
import pool from './db.js'
import session from './session.js'

const app = express()
const PORT = 5000

app.use(express.json())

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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})