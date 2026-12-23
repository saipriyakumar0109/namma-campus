import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'
import { toComplaint } from './complaints.js'

const router = Router()

router.get('/api/admin/complaints', requireRole('admin'), async (req, res) => {
  const complaints = await pool.query('SELECT * FROM complaints ORDER BY created_at DESC')
  const staff = await pool.query("SELECT id, name FROM users WHERE role = 'staff' AND is_active ORDER BY name")

  res.json({
    complaints: complaints.rows.map((row) => ({ ...toComplaint(row), assignedTo: row.assigned_to })),
    staff: staff.rows,
  })
})

router.patch('/api/admin/complaints/:id', requireRole('admin'), async (req, res) => {
  const { assignedTo, priority } = req.body || {}

  if (!['Low', 'Medium', 'High'].includes(priority)) {
    return res.status(400).json({ message: 'Invalid priority.' })
  }

  if (assignedTo !== null) {
    const found = await pool.query(
      "SELECT 1 FROM users WHERE id = $1 AND role = 'staff' AND is_active",
      [Number(assignedTo) || 0]
    )
    if (!found.rows[0]) return res.status(400).json({ message: 'Choose a valid staff member.' })
  }

  await pool.query(
    'UPDATE complaints SET assigned_to = $1, priority = $2, updated_at = NOW() WHERE id = $3',
    [assignedTo, priority, Number(req.params.id) || 0]
  )
  res.json({ message: 'Saved.' })
})

export default router