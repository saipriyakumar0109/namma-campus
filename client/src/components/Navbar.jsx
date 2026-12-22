import { Link } from 'react-router'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">NAMMA CAMPUS</Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#how-it-works">How It Works</a>
        <a href="/#campus-voice">Campus Voice</a>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  )
}

export default Navbar