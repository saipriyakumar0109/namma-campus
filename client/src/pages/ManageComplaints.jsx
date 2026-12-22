import { useState } from 'react'
import complaints from '../data/complaints'
import { staffMembers } from '../data/people'
import './StudentDashboard.css'
import './Admin.css'

function ManageComplaints() {
  const [assigned, setAssigned] = useState({})

  return (
    <div className="student-home">
      <h1>Manage Complaints</h1>
      <p>Assign each complaint to a staff member.</p>
      <div className="table-box">
        <table>
          <thead><tr><th>Complaint</th><th>Category</th><th>Status</th><th>Assigned To</th></tr></thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.status}</td>
                <td>
                  <select aria-label={`Assign ${c.title}`} value={assigned[c.id] || ''} onChange={(e) => setAssigned({ ...assigned, [c.id]: e.target.value })}>
                    <option value="">Not assigned</option>
                    {staffMembers.map((s) => <option key={s.id}>{s.name}</option>)}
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
