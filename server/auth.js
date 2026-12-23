import cookieParser from 'cookie-parser'
import jwt from 'jsonwebtoken'
import pool from './db.js'

export function requireRole(role) {
  return [
    cookieParser(),
    async (req, res, next) => {
      try {
        const { id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET)
        const result = await pool.query('SELECT id, role FROM users WHERE id = $1 AND is_active', [id])
        req.user = result.rows[0]
      } catch {
        req.user = null
      }

      if (!req.user) return res.status(401).json({ message: 'Please log in again.' })
      if (req.user.role !== role) return res.status(403).json({ message: 'You are not allowed to do this.' })
      next()
    },
  ]
}