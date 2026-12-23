import { useEffect, useState } from 'react'
import { Navigate } from 'react-router'

const homes = { student: '/dashboard', staff: '/staff', admin: '/admin' }

function Protected({ role, children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => setUser(null))
  }, [])

  if (user === undefined) return <p>Loading...</p>
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={homes[user.role]} replace />
  return children
}

export default Protected