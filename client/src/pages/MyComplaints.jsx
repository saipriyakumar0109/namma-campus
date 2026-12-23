import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import './StudentDashboard.css'
import './MyComplaints.css'

function MyComplaints() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')

    const [complaints, setComplaints] = useState([])

  useEffect(() => {
    fetch('/api/complaints/mine')
      .then((res) => (res.ok ? res.json() : []))
      .then(setComplaints)
      .catch(() => setComplaints([]))
  }, [])

  const filtered = complaints.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (status === 'All' || c.status === status)
  )

  const stats = [
    { label: 'Total Complaints', value: complaints.length },
    { label: 'In Progress', value: complaints.filter((c) => c.status === 'In Progress').length },
    { label: 'Resolved', value: complaints.filter((c) => c.status === 'Resolved').length },
  ]

  return (
    <div className="student-home">
      <h1>My Complaints</h1>
      <p>View and track the complaints you have submitted.</p>

      <div className="filters">
        <input
          type="search"
          aria-label="Search your complaints"
          placeholder="Search your complaints..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>

      <h2>All Submitted Complaints</h2>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Complaint</th>
              <th>Category</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.date}</td>
                <td>{c.status}</td>
                <td><Link to={`/dashboard/complaints/${c.id}`} className="view-link">View</Link></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5">No complaints found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2>Need help with a complaint?</h2>
      <p>Open a complaint to view its details and latest updates.</p>
    </div>
  )
}

export default MyComplaints