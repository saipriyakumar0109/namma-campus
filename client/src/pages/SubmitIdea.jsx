import { useState } from 'react'
import { useNavigate } from 'react-router'
import './SubmitComplaint.css'

const categories = ['Facilities', 'Library', 'Environment', 'Academics', 'Canteen', 'Events', 'Other']

function SubmitIdea() {
  const [form, setForm] = useState({ title: '', category: '', description: '', benefit: '', anonymous: false })
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const res = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) return navigate('/dashboard/voice')
      setMessage((await res.json()).message)
    } catch {
      setMessage('Could not reach the server. Please try again.')
    }
  }

  return (
    <div className="submit-page">
      <h1>Share Your Idea</h1>
      <p>Have a suggestion to improve campus life? Share it with the community.</p>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Idea Title</label>
        <input id="title" name="title" maxLength="150" value={form.title} onChange={handleChange} placeholder="Give your idea a short title" required />

        <label htmlFor="category">Select Category</label>
        <select id="category" name="category" value={form.category} onChange={handleChange} required>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <label htmlFor="description">Describe Your Idea</label>
        <textarea id="description" name="description" rows="5" maxLength="2000" value={form.description} onChange={handleChange} placeholder="Explain your suggestion and how it could improve campus life..." required />

        <label htmlFor="benefit">Expected Benefit</label>
        <textarea id="benefit" name="benefit" rows="2" maxLength="500" value={form.benefit} onChange={handleChange} placeholder="What positive change could this idea bring?" required />

        <label className="anonymous">
          <input type="checkbox" name="anonymous" checked={form.anonymous} onChange={handleChange} />
          <span>
            Submit anonymously
            <small>Your name will not be displayed with the published idea.</small>
          </span>
        </label>

        {message && <p>{message}</p>}

        <div className="form-actions">
          <button type="submit" className="submit-button">Submit Idea</button>
          <button type="button" className="cancel-button" onClick={() => navigate('/dashboard/voice')}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default SubmitIdea