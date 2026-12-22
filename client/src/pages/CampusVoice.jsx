import { useState } from 'react'
import { Link } from 'react-router'
import ideas from '../data/ideas'
import './StudentDashboard.css'
import './CampusVoice.css'

const filters = ['All Ideas', 'Popular', 'Recent', 'Most Supported']

function CampusVoice() {
  const [filter, setFilter] = useState('All Ideas')
  const [supported, setSupported] = useState([])

  function toggleSupport(id) {
    if (supported.includes(id)) {
      setSupported(supported.filter((item) => item !== id))
    } else {
      setSupported([...supported, id])
    }
  }

  let list = ideas.map((idea) => ({
    ...idea,
    total: idea.votes + (supported.includes(idea.id) ? 1 : 0),
  }))

  if (filter === 'Popular') list = list.filter((idea) => idea.total >= 20)
  if (filter === 'Recent') list.sort((a, b) => b.date.localeCompare(a.date))
  if (filter === 'Most Supported') list.sort((a, b) => b.total - a.total)

  return (
    <div className="student-home">
      <h1>Campus Voice</h1>
      <p>A space for students to share ideas and make our campus better.</p>

      <div className="voice-banner">
        <h3>Have an idea for a better campus?</h3>
        <p>Your suggestions can help improve everyday campus life.</p>
        <Link to="/dashboard/voice/new" className="dash-button">+ Share an Idea</Link>
      </div>

      <h2>Explore Ideas</h2>
      <div className="voice-filters">
        {filters.map((name) => (
          <button key={name} className={filter === name ? 'selected' : ''} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>

      {list.map((idea) => (
        <div className="idea-card" key={idea.id}>
          <div>
            <h3>{idea.title}</h3>
            <p>{idea.text}</p>
            <strong>{idea.category} · {idea.total} votes</strong>
          </div>
          <div className="idea-side">
            <span>{idea.total >= 20 ? 'Popular' : ''}</span>
            <button aria-pressed={supported.includes(idea.id)} onClick={() => toggleSupport(idea.id)}>
              {supported.includes(idea.id) ? 'Supported ✓' : 'Support ↑'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default CampusVoice