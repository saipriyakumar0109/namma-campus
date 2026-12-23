import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'

const router = Router()

router.get('/api/categories', async (req, res) => {
  const result = await pool.query('SELECT id, name FROM categories ORDER BY name')
  res.json(result.rows)
})

router.post('/api/admin/categories', requireRole('admin'), async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''

  if (!name || name.length > 50) return res.status(400).json({ message: 'Enter a category name.' })

  await pool.query('INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING', [name])
  res.status(201).json({ message: 'Saved.' })
})

router.delete('/api/admin/categories/:id', requireRole('admin'), async (req, res) => {
  await pool.query('DELETE FROM categories WHERE id = $1', [Number(req.params.id) || 0])
  res.json({ message: 'Removed.' })
})

export default router