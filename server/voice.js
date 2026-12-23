import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'

const router = Router()

router.get('/api/ideas', requireRole('student'), async (req, res) => {
  const result = await pool.query(
    `SELECT i.id, i.title, i.category, i.description AS text, i.created_at AS date,
            COUNT(s.user_id)::int AS votes,
            COALESCE(BOOL_OR(s.user_id = $1), FALSE) AS supported
     FROM ideas i LEFT JOIN idea_supports s ON s.idea_id = i.id
     WHERE NOT i.is_hidden
     GROUP BY i.id
     ORDER BY i.id`,
    [req.user.id]
  )
  res.json(result.rows)
})

router.post('/api/ideas', requireRole('student'), async (req, res) => {
  const { title, category, description, benefit, anonymous } = req.body || {}
  const valid = (text, max) => typeof text === 'string' && text.trim() && text.length <= max

  if (!valid(title, 150) || !valid(category, 50) || !valid(description, 2000) || !valid(benefit, 500)) {
    return res.status(400).json({ message: 'Please fill in all the fields correctly.' })
  }

  await pool.query(
    'INSERT INTO ideas (user_id, title, category, description, benefit, is_anonymous) VALUES ($1, $2, $3, $4, $5, $6)',
    [req.user.id, title.trim(), category, description.trim(), benefit.trim(), anonymous === true]
  )
  res.status(201).json({ message: 'Your idea has been shared.' })
})

router.post('/api/ideas/:id/support', requireRole('student'), async (req, res) => {
  const id = Number(req.params.id) || 0
  const idea = await pool.query('SELECT 1 FROM ideas WHERE id = $1 AND NOT is_hidden', [id])
  if (!idea.rows[0]) return res.status(404).json({ message: 'Idea not found.' })

  const removed = await pool.query('DELETE FROM idea_supports WHERE idea_id = $1 AND user_id = $2', [id, req.user.id])

  if (!removed.rowCount) {
    await pool.query('INSERT INTO idea_supports (idea_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [id, req.user.id])
  }
  res.json({ message: 'Saved.' })
})

router.get('/api/admin/ideas', requireRole('admin'), async (req, res) => {
  const result = await pool.query(
    'SELECT id, title, description AS text, is_hidden AS hidden FROM ideas ORDER BY id DESC'
  )
  res.json(result.rows)
})

router.patch('/api/admin/ideas/:id', requireRole('admin'), async (req, res) => {
  await pool.query('UPDATE ideas SET is_hidden = $1 WHERE id = $2', [req.body?.hidden === true, Number(req.params.id) || 0])
  res.json({ message: 'Saved.' })
})

export default router