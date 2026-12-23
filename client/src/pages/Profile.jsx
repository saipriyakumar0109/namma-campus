import { useEffect, useState } from 'react'
import './StudentDashboard.css'
import './ComplaintDetails.css'

function Profile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => setUser(null))
  }, [])

  if (!user) return <p>Loading...</p>

  return (
    <div className="student-home">
      <h1>My Profile</h1>
      <p>Your account details.</p>

      <div className="detail-card">
        <dl>
          <div className="detail-row"><dt>Name</dt><dd>{user.name}</dd></div>
          <div className="detail-row"><dt>Email</dt><dd>{user.email}</dd></div>
          <div className="detail-row"><dt>Role</dt><dd>{user.role}</dd></div>
        </dl>
      </div>
    </div>
  )
}

export default Profile