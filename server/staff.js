import { Router } from 'express'
import pool from './db.js'
import { requireRole } from './auth.js'
import { toComplaint } from './complaints.js'

const router = Router()
const statuses = ['Pending', 'Under Review', 'In Progress', 'Resolved']

router.get('/api/staff/complaints', requireRole('staff'), async (req, res) => {
  const result = await pool.query(
    `SELECT c.*, u.name AS reporter_name
     FROM complaints c JOIN users u ON u.id = c.user_id
     WHERE c.assigned_to = $1
     ORDER BY c.created_at DESC`,
    [req.user.id]
  )

  res.json(
    result.rows.map((row) => ({
      ...toComplaint(row),
      reporter: row.is_anonymous ? 'Anonymous' : row.reporter_name,
    }))
  )
})

router.patch('/api/staff/complaints/:id', requireRole('staff'), async (req, res) => {
  const { status, note = '' } = req.body || {}

  if (!statuses.includes(status) || typeof note !== 'string' || note.length > 1000) {
    return res.status(400).json({ message: 'Invalid update.' })
  }

  const result = await pool.query(
    `UPDATE complaints
     SET status = $1, latest_update = COALESCE(NULLIF($2, ''), latest_update), updated_at = NOW()
     WHERE id = $3 AND assigned_to = $4`,
    [status, note.trim(), Number(req.params.id) || 0, req.user.id]
  )

  if (!result.rowCount) return res.status(404).json({ message: 'Complaint not found.' })
  res.json({ message: 'Update saved.' })
})

export default router