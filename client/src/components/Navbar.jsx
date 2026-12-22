import { Link } from 'react-router'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">NAMMA CAMPUS</Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#how-it-works">How It Works</Link>
        <Link to="/dashboard/voice">Campus Voice</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  )
}

export default Navbar