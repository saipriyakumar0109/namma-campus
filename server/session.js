import { Router } from 'express'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from './db.js'

const router = Router()

async function currentUser(req) {
  try {
    const { id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET)
    const result = await pool.query('SELECT * FROM users WHERE id = $1 AND is_active', [id])
    return result.rows[0]
  } catch {
    return null
  }
}

router.get('/api/auth/me', cookieParser(), async (req, res) => {
  const user = await currentUser(req)
  if (!user) return res.status(401).json({ message: 'Not logged in.' })
  res.json({ name: user.name, email: user.email, role: user.role })
})

router.patch('/api/auth/password', cookieParser(), async (req, res) => {
  const user = await currentUser(req)
  if (!user) return res.status(401).json({ message: 'Please log in again.' })

  const { current, next } = req.body || {}
  if (typeof current !== 'string' || typeof next !== 'string' || next.length < 8 || next.length > 72) {
    return res.status(400).json({ message: 'New password must be 8 to 72 characters.' })
  }
  if (!(await bcrypt.compare(current, user.password_hash))) {
    return res.status(400).json({ message: 'Current password is wrong.' })
  }

  await pool.query('UPDATE users SET password_hash = $1 WHERE id = $2', [await bcrypt.hash(next, 10), user.id])
  res.json({ message: 'Password changed.' })
})

router.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'Logged out.' })
})

export default router