import { useState } from 'react'
import './StudentDashboard.css'
import './Admin.css'

function ManageCategories() {
  const [categories, setCategories] = useState(['Network', 'Electrical', 'Maintenance', 'Plumbing', 'Cleanliness', 'Canteen'])
  const [name, setName] = useState('')

  function addCategory(event) {
    event.preventDefault()
    const value = name.trim()
    if (!value || categories.includes(value)) return
    setCategories([...categories, value])
    setName('')
  }

  return (
    <div className="student-home">
      <h1>Manage Categories</h1>
      <form className="admin-row" onSubmit={addCategory}>
        <input aria-label="New category" placeholder="New category" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="admin-button">Add</button>
      </form>
      {categories.map((category) => (
        <div className="admin-row" key={category}>
          <span>{category}</span>
          <button className="admin-button" onClick={() => setCategories(categories.filter((c) => c !== category))}>Remove</button>
        </div>
      ))}
    </div>
  )
}

export default ManageCategories