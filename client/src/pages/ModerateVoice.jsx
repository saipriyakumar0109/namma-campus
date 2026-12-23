import { useEffect, useState } from 'react'
import './StudentDashboard.css'
import './Admin.css'

function ModerateVoice() {
  const [ideas, setIdeas] = useState([])

  async function load() {
    const res = await fetch('/api/admin/ideas')
    if (res.ok) setIdeas(await res.json())
  }

  useEffect(() => {
    load()
  }, [])

  async function toggle(idea) {
    await fetch(`/api/admin/ideas/${idea.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hidden: !idea.hidden }),
    })
    load()
  }

  return (
    <div className="student-home">
      <h1>Campus Voice Moderation</h1>
      {ideas.length === 0 && <p>No ideas yet.</p>}
      {ideas.map((idea) => (
        <div key={idea.id}>
          <h2>{idea.title} {idea.hidden && '(Hidden)'}</h2>
          <p>{idea.text}</p>
          <button className="admin-button" onClick={() => toggle(idea)}>
            {idea.hidden ? 'Restore' : 'Hide'}
          </button>
        </div>
      ))}
    </div>
  )
}

export default ModerateVoice