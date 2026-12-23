import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'

const router = Router()

const categories = ['Network', 'Electrical', 'Furniture', 'Classroom Equipment', 'Maintenance', 'Plumbing', 'Cleanliness', 'Canteen', 'New Facility Request']

router.post('/api/complaints', requireRole('student'), async (req, res) => {
  const { title, category, location, description, anonymous } = req.body || {}
  const valid = (text, max) => typeof text === 'string' && text.trim() && text.length <= max

  if (!valid(title, 150) || !valid(location, 150) || !valid(description, 2000) || !categories.includes(category)) {
    return res.status(400).json({ message: 'Please fill in all the fields correctly.' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO complaints (user_id, title, category, location, description, is_anonymous)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [req.user.id, title.trim(), category, location.trim(), description.trim(), anonymous === true]
    )
    res.status(201).json({ message: `Complaint submitted. Your complaint number is ${result.rows[0].id}.` })
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Could not save your complaint.' })
  }
})

export default router