import complaints from '../data/complaints'
import './StudentDashboard.css'
import './Admin.css'

function Analytics() {
  return (
    <div className="student-home">
      <h1>Analytics</h1>
      {['status', 'category'].map((field) => (
        <div key={field}>
          <h2>Complaints by {field}</h2>
          {[...new Set(complaints.map((c) => c[field]))].map((value) => {
            const count = complaints.filter((c) => c[field] === value).length
            return (
              <div key={value}>
                <p>{value}: {count}</p>
                <div className="bar" style={{ width: `${(count / complaints.length) * 100}%` }} />
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default Analytics