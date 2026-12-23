import { useEffect, useState } from 'react'
import './StudentDashboard.css'
import './Admin.css'

function ManageCategories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  async function load() {
    const res = await fetch('/api/categories')
    if (res.ok) setCategories(await res.json())
  }

  useEffect(() => {
    load()
  }, [])

  async function send(url, options) {
    try {
      const res = await fetch(url, options)
      const data = await res.json()
      setMessage(data.message)
      load()
      return res.ok
    } catch {
      setMessage('Something went wrong. Check the server terminal.')
      return false
    }
  }

  async function addCategory(event) {
    event.preventDefault()
    const added = await send('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    })
    if (added) setName('')
  }

  return (
    <div className="student-home">
      <h1>Manage Categories</h1>
      <form className="admin-row" onSubmit={addCategory}>
        <input aria-label="New category" placeholder="New category" maxLength="50" value={name} onChange={(e) => setName(e.target.value)} required />
        <button className="admin-button">Add</button>
      </form>
      {message && <p>{message}</p>}
      {categories.map((category) => (
        <div className="admin-row" key={category.id}>
          <span>{category.name}</span>
          <button className="admin-button" onClick={() => send(`/api/admin/categories/${category.id}`, { method: 'DELETE' })}>Remove</button>
        </div>
      ))}
    </div>
  )
}

export default ManageCategories