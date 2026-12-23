import { Router } from 'express'
import cookieParser from 'cookie-parser'
import jwt from 'jsonwebtoken'
import pool from './db.js'

const router = Router()

router.get('/api/auth/me', cookieParser(), async (req, res) => {
  try {
    const { id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET)
    const result = await pool.query('SELECT name, email, role FROM users WHERE id = $1 AND is_active', [id])

    if (!result.rows[0]) return res.status(401).json({ message: 'Not logged in.' })
    res.json(result.rows[0])
  } catch {
    res.status(401).json({ message: 'Not logged in.' })
  }
})

router.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'Logged out.' })
})

export default router
