import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import './SubmitComplaint.css'

const emptyForm = { title: '', category: '', location: '', description: '', anonymous: false }

function SubmitComplaint() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => (res.ok ? res.json() : []))
      .then(setCategories)
      .catch(() => setMessage('Could not load categories.'))
  }, [])

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      setMessage(data.message)
      if (response.ok) setForm(emptyForm)
    } catch {
      setMessage('Could not reach the server. Please try again.')
    }
  }

  return (
    <div className="submit-page">
      <h1>Submit a Complaint</h1>
      <p>Help us improve your campus by reporting an issue.</p>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Complaint Title</label>
        <input id="title" name="title" maxLength="150" value={form.title} onChange={handleChange} placeholder="Enter a short title for your complaint" required />

        <label htmlFor="category">Select Category</label>
        <select id="category" name="category" value={form.category} onChange={handleChange} required>
          <option value="">Choose a category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <label htmlFor="location">Where is the issue?</label>
        <input id="location" name="location" maxLength="150" value={form.location} onChange={handleChange} placeholder="Example: Classroom 201, Block A" required />

        <label htmlFor="description">Describe the Issue</label>
        <textarea id="description" name="description" rows="4" maxLength="2000" value={form.description} onChange={handleChange} placeholder="Explain the problem in detail..." required />

        <label className="anonymous">
          <input type="checkbox" name="anonymous" checked={form.anonymous} onChange={handleChange} />
          <span>
            Submit anonymously
            <small>Your identity will not be shown to ordinary complaint handlers.</small>
          </span>
        </label>

        {message && <p>{message}</p>}

        <div className="form-actions">
          <button type="submit" className="submit-button">Submit Complaint</button>
          <button type="button" className="cancel-button" onClick={() => navigate('/dashboard')}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default SubmitComplaint