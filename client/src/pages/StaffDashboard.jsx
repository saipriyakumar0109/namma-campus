import { useState } from 'react'
import data from '../data/complaints'
import './StudentDashboard.css'
import './StaffDashboard.css'

function StaffDashboard() {
  const [complaints, setComplaints] = useState(data)
  const [selectedId, setSelectedId] = useState(data[0].id)
  const [status, setStatus] = useState(data[0].status)
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')

  const selected = complaints.find((c) => c.id === selectedId)
  const count = (value) => complaints.filter((c) => c.status === value).length

  function selectComplaint(complaint) {
    setSelectedId(complaint.id)
    setStatus(complaint.status)
    setNote('')
    setMessage('')
  }

  function handleSave(event) {
    event.preventDefault()
    const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

    setComplaints(
      complaints.map((c) =>
        c.id === selectedId ? { ...c, status, update: note || c.update, updatedOn: today } : c
      )
    )
    setNote('')
    setMessage('Updated on this screen only. It will be saved once we add the backend.')
  }

  return (
    <div className="student-home">
      <h1>Complaint Management</h1>
      <p>Review assigned complaints and keep students updated on their progress.</p>

      <div className="stats staff-stats">
        <div className="stat-card"><p>Assigned</p><strong>{complaints.length}</strong></div>
        <div className="stat-card"><p>Pending</p><strong>{count('Pending')}</strong></div>
        <div className="stat-card"><p>Resolved</p><strong>{count('Resolved')}</strong></div>
      </div>

      <h2 id="assigned">Assigned Complaints</h2>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Complaint</th><th>Category</th><th>Date</th>
              <th>Priority</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td>{c.title}</td><td>{c.category}</td><td>{c.date}</td>
                <td>{c.priority}</td><td>{c.status}</td>
                <td><button className="table-button" onClick={() => selectComplaint(c)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="update">Update Complaint Status</h2>
      <form className="update-form" onSubmit={handleSave}>
        <strong>Selected Complaint: {selected.title} ({selected.code})</strong>
        <p>{selected.description}</p>
        <p>Latest update: {selected.update}</p>

        <label htmlFor="status">Update Status</label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Under Review</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <label htmlFor="note">Resolution Notes</label>
        <textarea id="note" rows="3" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add an update or describe the action taken..." />

        <button type="submit" className="dash-button">Save Update</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  )
}

export default StaffDashboard