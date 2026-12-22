import { useState } from 'react'
import { students, staffMembers } from '../data/people'
import './StudentDashboard.css'
import './Admin.css'

function ManagePeople({ type }) {
  const isStaff = type === 'staff'
  const [people, setPeople] = useState(isStaff ? staffMembers : students)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function addStaff(event) {
    event.preventDefault()
    if (!name.trim() || people.some((p) => p.email === email)) return
    setPeople([...people, { id: Date.now(), name, email, active: true }])
    setName('')
    setEmail('')
  }

  function toggle(id) {
    setPeople(people.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
  }

  return (
    <div className="student-home">
      <h1>{isStaff ? 'Manage Staff' : 'Manage Users'}</h1>

      {isStaff && (
        <form className="admin-row" onSubmit={addStaff}>
          <input aria-label="Staff name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input aria-label="Staff email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button className="admin-button">Add Staff</button>
        </form>
      )}

      <div className="table-box">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {people.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.active ? 'Active' : 'Inactive'}</td>
                <td><button className="admin-button" onClick={() => toggle(p.id)}>{p.active ? 'Deactivate' : 'Activate'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManagePeople