import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import './StudentDashboard.css'
import './ComplaintDetails.css'

const steps = ['Submitted', 'Under Review', 'In Progress', 'Resolved']
const completed = { Pending: 1, 'Under Review': 2, 'In Progress': 3, Resolved: 4 }

function ComplaintDetails() {
  const { id } = useParams()
  const [complaint, setComplaint] = useState(undefined)

  useEffect(() => {
    fetch(`/api/complaints/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setComplaint)
      .catch(() => setComplaint(null))
  }, [id])

  if (complaint === undefined) return <p>Loading...</p>
  if (!complaint) return <h1>Complaint not found</h1>

  const details = [
    ['Complaint ID', complaint.code],
    ['Category', complaint.category],
    ['Location', complaint.location],
    ['Submitted', complaint.date],
    ['Priority', complaint.priority],
  ]

  return (
    <div className="student-home">
      <Link to="/dashboard/complaints" className="back-link">← Back to My Complaints</Link>
      <h1>Complaint Details</h1>
      <p>View the information and progress of your submitted complaint.</p>

      <div className="detail-card">
        <div className="detail-top">
          <h3>{complaint.title}</h3>
          <span className="status-badge">{complaint.status}</span>
        </div>
        <dl>
          {details.map(([label, value]) => (
            <div className="detail-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h2>Description</h2>
      <div className="detail-card">{complaint.description}</div>
      {complaint.imageUrl && <img src={complaint.imageUrl} alt="Attached evidence" style={{ maxWidth: '100%', marginTop: 16 }} />}

      <h2>Complaint Progress</h2>
      <ol className="tracker">
        {steps.map((step, index) => {
          const done = index < completed[complaint.status]
          return (
            <li key={step} className={done ? 'done' : ''}>
              <span className="circle">{done ? '✓' : index + 1}</span>
              {step}
            </li>
          )
        })}
      </ol>

      <h2>Latest Update</h2>
      <div className="detail-card">
        <p>{complaint.update}</p>
        <small>Updated: {complaint.updatedOn}</small>
      </div>
    </div>
  )
}

export default ComplaintDetails