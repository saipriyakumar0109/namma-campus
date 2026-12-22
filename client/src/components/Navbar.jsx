import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">NAMMA CAMPUS</a>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#campus-voice">Campus Voice</a>
        <a href="#login">Login</a>
      </nav>
    </header>
  )
}

export default Navbar