import { Link } from 'react-router'
import complaints from '../data/complaints'
import ideas from '../data/ideas'
import './StudentDashboard.css'

function AdminDashboard() {
  const stats = [
    { label: 'Total Complaints', value: complaints.length },
    { label: 'Not Yet Resolved', value: complaints.filter((c) => c.status !== 'Resolved').length },
    { label: 'Campus Voice Ideas', value: ideas.length },
  ]

  return (
    <div className="student-home">
      <h1>Admin Dashboard</h1>
      <p>Overview of complaints and ideas (sample data).</p>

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
