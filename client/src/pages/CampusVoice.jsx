import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import './StudentDashboard.css'
import './CampusVoice.css'

const filters = ['All Ideas', 'Popular', 'Recent', 'Most Supported']

function CampusVoice() {
  const [ideas, setIdeas] = useState([])
  const [filter, setFilter] = useState('All Ideas')

  async function load() {
    const res = await fetch('/api/ideas')
    if (res.ok) setIdeas(await res.json())
  }

  useEffect(() => {
    load()
  }, [])

  async function toggleSupport(id) {
    await fetch(`/api/ideas/${id}/support`, { method: 'POST' })
    load()
  }

  let list = [...ideas]
  if (filter === 'Popular') list = list.filter((idea) => idea.votes >= 20)
  if (filter === 'Recent') list.sort((a, b) => b.date.localeCompare(a.date))
  if (filter === 'Most Supported') list.sort((a, b) => b.votes - a.votes)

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

      {list.length === 0 && <p>No ideas here yet.</p>}

      {list.map((idea) => (
        <div className="idea-card" key={idea.id}>
          <div>
            <h3>{idea.title}</h3>
            <p>{idea.text}</p>
            <strong>{idea.category} · {idea.votes} votes</strong>
          </div>
          <div className="idea-side">
            <span>{idea.votes >= 20 ? 'Popular' : ''}</span>
            <button aria-pressed={idea.supported} onClick={() => toggleSupport(idea.id)}>
              {idea.supported ? 'Supported ✓' : 'Support ↑'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default CampusVoice