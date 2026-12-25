import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'
import { readImage, saveImage } from './upload.js'

const router = Router()

const formatDate = (value) =>
  value.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })

export const toComplaint = (row) => ({
  id: row.id,
  code: `NC-${row.created_at.getFullYear()}-${String(row.id).padStart(3, '0')}`,
  title: row.title,
  category: row.category,
  location: row.location,
  description: row.description,
  status: row.status,
  priority: row.priority,
  update: row.latest_update,
  imageUrl: row.image_url,
  date: formatDate(row.created_at),
  updatedOn: formatDate(row.updated_at),
})

router.post('/api/complaints', requireRole('student'), readImage, async (req, res) => {
  const { title, category, location, description, anonymous } = req.body || {}
  const valid = (text, max) => typeof text === 'string' && text.trim() && text.length <= max

  if (!valid(title, 150) || !valid(location, 150) || !valid(description, 2000) || !valid(category, 50)) {
    return res.status(400).json({ message: 'Please fill in all the fields correctly.' })
  }

  try {
    const found = await pool.query('SELECT 1 FROM categories WHERE name = $1', [category])
    if (!found.rows[0]) return res.status(400).json({ message: 'Choose a valid category.' })

    const imageUrl = req.file ? await saveImage(req.file) : null

    const result = await pool.query(
      `INSERT INTO complaints (user_id, title, category, location, description, is_anonymous, image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [req.user.id, title.trim(), category, location.trim(), description.trim(), anonymous === 'true', imageUrl]
    )
    res.status(201).json({ message: `Complaint submitted. Your complaint number is ${result.rows[0].id}.` })
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Could not save your complaint.' })
  }
})

router.get('/api/complaints/mine', requireRole('student'), async (req, res) => {
  const result = await pool.query('SELECT * FROM complaints WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id])
  res.json(result.rows.map(toComplaint))
})

router.get('/api/complaints/:id', requireRole('student'), async (req, res) => {
  const result = await pool.query('SELECT * FROM complaints WHERE id = $1 AND user_id = $2', [Number(req.params.id) || 0, req.user.id])

  if (!result.rows[0]) return res.status(404).json({ message: 'Complaint not found.' })
  res.json(toComplaint(result.rows[0]))
})

export default router