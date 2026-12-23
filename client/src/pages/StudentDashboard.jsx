import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import './StudentDashboard.css'

function StudentDashboard() {
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    fetch('/api/complaints/mine')
      .then((res) => (res.ok ? res.json() : []))
      .then(setComplaints)
      .catch(() => setComplaints([]))
  }, [])

  const count = (status) => complaints.filter((c) => c.status === status).length

  const stats = [
    { label: 'Total Complaints', value: complaints.length },
    { label: 'In Progress', value: count('In Progress') },
    { label: 'Resolved', value: count('Resolved') },
  ]

  return (
    <div className="student-home">
      <h1>Welcome back, Student!</h1>
      <p>Here's an overview of your campus activity.</p>
      <Link to="/dashboard/submit" className="dash-button">+ Submit Complaint</Link>

      <h2>Your Complaint Overview</h2>
      <div className="stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>

      <div className="section-title">
        <h2>Recent Complaints</h2>
        <Link to="/dashboard/complaints">View All →</Link>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Complaint</th>
              <th>Category</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.slice(0, 3).map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.date}</td>
                <td>{c.status}</td>
              </tr>
            ))}
            {complaints.length === 0 && (
              <tr>
                <td colSpan="4">No complaints yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2>Campus Voice</h2>
      <p>Have an idea to make our campus better? Share it with everyone.</p>
      <Link to="/dashboard/voice" className="dash-button">+ Share an Idea</Link>
    </div>
  )
}

export default StudentDashboard