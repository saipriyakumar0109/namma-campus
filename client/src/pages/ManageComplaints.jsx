import { useEffect, useState } from 'react'
import './StudentDashboard.css'
import './Admin.css'

function ManageComplaints() {
  const [data, setData] = useState({ complaints: [], staff: [] })

  async function load() {
    const res = await fetch('/api/admin/complaints')
    if (res.ok) setData(await res.json())
  }

  useEffect(() => {
    load()
  }, [])

  async function save(complaint, changes) {
    const { assignedTo, priority } = { ...complaint, ...changes }

    await fetch(`/api/admin/complaints/${complaint.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assignedTo, priority }),
    })
    load()
  }

  return (
    <div className="student-home">
      <h1>Manage Complaints</h1>
      <p>Set the priority and assign each complaint to a staff member.</p>
      <div className="table-box">
        <table>
          <thead>
            <tr><th>Complaint</th><th>Category</th><th>Status</th><th>Priority</th><th>Assigned To</th></tr>
          </thead>
          <tbody>
            {data.complaints.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.status}</td>
                <td>
                  <select aria-label={`Priority for ${c.title}`} value={c.priority} onChange={(e) => save(c, { priority: e.target.value })}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </td>
                <td>
                  <select
                    aria-label={`Assign ${c.title}`}
                    value={c.assignedTo || ''}
                    onChange={(e) => save(c, { assignedTo: e.target.value ? Number(e.target.value) : null })}
                  >
                    <option value="">Not assigned</option>
                    {data.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageComplaints