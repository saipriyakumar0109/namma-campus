import { Link } from 'react-router'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>
        Our Campus.<br />
        Our Voice.<br />
        Our Change.
      </h1>

      <p>
        A simple way to report campus issues, track their progress and
        share ideas for a better campus.
      </p>

      <div className="hero-buttons">
        <Link to="/login" className="button button-primary">Report an Issue</Link>
        <Link to="/dashboard/voice" className="button button-secondary">Explore Campus Voice</Link>
      </div>
    </section>
  )
}

export default Hero