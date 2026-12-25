import { Router } from 'express'
import bcrypt from 'bcryptjs'
import pool from './db.js'
import { requireRole } from './auth.js'
import { toComplaint } from './complaints.js'

const router = Router()
const validPassword = (p) => typeof p === 'string' && p.length >= 8 && p.length <= 72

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
    const found = await pool.query("SELECT 1 FROM users WHERE id = $1 AND role = 'staff' AND is_active", [
      Number(assignedTo) || 0,
    ])
    if (!found.rows[0]) return res.status(400).json({ message: 'Choose a valid staff member.' })
  }
  await pool.query('UPDATE complaints SET assigned_to = $1, priority = $2, updated_at = NOW() WHERE id = $3', [
    assignedTo,
    priority,
    Number(req.params.id) || 0,
  ])
  res.json({ message: 'Saved.' })
})

router.get('/api/admin/users', requireRole('admin'), async (req, res) => {
  const role = req.query.role === 'staff' ? 'staff' : 'student'
  const result = await pool.query(
    'SELECT id, name, email, is_active AS active FROM users WHERE role = $1 ORDER BY name',
    [role]
  )
  res.json(result.rows)
})

router.post('/api/admin/staff', requireRole('admin'), async (req, res) => {
  const { name, email, password } = req.body || {}
  if (typeof name !== 'string' || !name.trim() || name.length > 100 ||
      typeof email !== 'string' || !email.includes('@') || email.length > 255 || !validPassword(password)) {
    return res.status(400).json({ message: 'Enter a name, email and password (8 to 72 characters).' })
  }
  try {
    await pool.query("INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'staff')", [
      name.trim(),
      email.trim().toLowerCase(),
      await bcrypt.hash(password, 10),
    ])
    res.status(201).json({ message: 'Staff account created.' })
  } catch (error) {
    const taken = error.code === '23505'
    res.status(taken ? 409 : 500).json({ message: taken ? 'This email is already registered.' : 'Could not create the account.' })
  }
})

router.patch('/api/admin/users/:id/password', requireRole('admin'), async (req, res) => {
  const { password } = req.body || {}
  if (!validPassword(password)) return res.status(400).json({ message: 'Password must be 8 to 72 characters.' })

  await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2 AND role <> 'admin'", [
    await bcrypt.hash(password, 10),
    Number(req.params.id) || 0,
  ])
  res.json({ message: 'Temporary password set.' })
})

router.patch('/api/admin/users/:id', requireRole('admin'), async (req, res) => {
  await pool.query("UPDATE users SET is_active = $1 WHERE id = $2 AND role <> 'admin'", [
    req.body?.active === true,
    Number(req.params.id) || 0,
  ])
  res.json({ message: 'Saved.' })
})

export default router