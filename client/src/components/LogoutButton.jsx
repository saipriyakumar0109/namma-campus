import { useNavigate } from 'react-router'

function LogoutButton() {
  const navigate = useNavigate()

  async function logout() {
    const response = await fetch('/api/auth/logout', { method: 'POST' })
    if (response.ok) navigate('/login')
  }

  return <button className="logout-button" onClick={logout}>Log Out</button>
}

export default LogoutButton