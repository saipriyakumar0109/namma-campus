import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message)
        return
      }

      const homes = { student: '/dashboard', staff: '/staff', admin: '/admin' }
      navigate(homes[data.role])
    } catch {
      setMessage('Could not reach the server. Please try again.')
    }
  }

  return (
    <main className="login">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Login</h1>

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Login</button>

        {message && <p>{message}</p>}

        <p>New student? <Link to="/register">Register</Link></p>
      </form>
    </main>
  )
}

export default Login