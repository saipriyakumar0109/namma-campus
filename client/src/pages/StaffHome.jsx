import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import './StudentDashboard.css'

function StaffHome() {
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    fetch('/api/staff/complaints')
      .then((res) => (res.ok ? res.json() : []))
      .then(setComplaints)
      .catch(() => setComplaints([]))
  }, [])

  const count = (status) => complaints.filter((c) => c.status === status).length

  return (
    <div className="student-home">
      <h1>Welcome back, Staff!</h1>
      <p>Here's an overview of the complaints assigned to you.</p>

      <h2>Your Work Overview</h2>
      <div className="stats">
        <div className="stat-card"><p>Assigned</p><strong>{complaints.length}</strong></div>
        <div className="stat-card"><p>In Progress</p><strong>{count('In Progress')}</strong></div>
        <div className="stat-card"><p>Resolved</p><strong>{count('Resolved')}</strong></div>
      </div>

      <div className="section-title">
        <h2>Assigned Complaints</h2>
        <Link to="/staff/complaints">View All →</Link>
      </div>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Complaint</th><th>Category</th><th>Submitted</th>
              <th>Priority</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.slice(0, 3).map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td><td>{c.category}</td><td>{c.date}</td>
                <td>{c.priority}</td><td>{c.status}</td>
              </tr>
            ))}
            {complaints.length === 0 && (
              <tr><td colSpan="5">No complaints assigned yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <h2>Quick Actions</h2>
      <Link to="/staff/complaints" className="dash-button">View All Complaints</Link>{' '}
      <Link to="/staff/complaints#update" className="dash-button">Update Complaint Status</Link>
    </div>
  )
}

export default StaffHome