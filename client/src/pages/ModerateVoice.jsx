import { useState } from 'react'
import ideas from '../data/ideas'
import './StudentDashboard.css'
import './Admin.css'

function ModerateVoice() {
  const [hidden, setHidden] = useState([])

  function toggle(id) {
    setHidden(hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id])
  }

  return (
    <div className="student-home">
      <h1>Campus Voice Moderation</h1>
      {ideas.map((idea) => (
        <div key={idea.id}>
          <h2>{idea.title} {hidden.includes(idea.id) && '(Hidden)'}</h2>
          <p>{idea.text}</p>
          <button className="admin-button" onClick={() => toggle(idea.id)}>
            {hidden.includes(idea.id) ? 'Restore' : 'Hide'}
          </button>
        </div>
      ))}
    </div>
  )
}

export default ModerateVoice