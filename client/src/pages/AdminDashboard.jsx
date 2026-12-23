import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import './StudentDashboard.css'

function AdminDashboard() {
  const [data, setData] = useState({ complaints: [], staff: [] })

  useEffect(() => {
    fetch('/api/admin/complaints')
      .then((res) => (res.ok ? res.json() : { complaints: [], staff: [] }))
      .then(setData)
  }, [])

  const stats = [
    { label: 'Total Complaints', value: data.complaints.length },
    { label: 'Not Yet Resolved', value: data.complaints.filter((c) => c.status !== 'Resolved').length },
    { label: 'Active Staff', value: data.staff.length },
  ]

  return (
    <div className="student-home">
      <h1>Admin Dashboard</h1>
      <p>Overview of campus complaints.</p>

      <div className="stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>

      <h2>Quick Actions</h2>
      <Link to="/admin/complaints" className="dash-button">Manage Complaints</Link>{' '}
      <Link to="/admin/staff" className="dash-button">Manage Staff</Link>
    </div>
  )
}

export default AdminDashboard