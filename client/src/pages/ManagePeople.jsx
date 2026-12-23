import { useEffect, useState } from 'react'
import './StudentDashboard.css'
import './Admin.css'

const emptyForm = { name: '', email: '', password: '' }

function ManagePeople({ type }) {
  const isStaff = type === 'staff'
  const url = `/api/admin/users?role=${isStaff ? 'staff' : 'student'}`
  const [people, setPeople] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')

  async function load() {
    const res = await fetch(url)
    if (res.ok) setPeople(await res.json())
  }

  useEffect(() => {
    load()
  }, [])

  async function send(path, method, body) {
    const res = await fetch(path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    setMessage(data.message)
    load()
    return res.ok
  }

  async function addStaff(event) {
    event.preventDefault()
    if (await send('/api/admin/staff', 'POST', form)) setForm(emptyForm)
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div className="student-home">
      <h1>{isStaff ? 'Manage Staff' : 'Manage Users'}</h1>

      {isStaff && (
        <form className="admin-row" onSubmit={addStaff}>
          <input name="name" aria-label="Staff name" placeholder="Name" value={form.name} onChange={change} required />
          <input name="email" aria-label="Staff email" type="email" placeholder="Email" value={form.email} onChange={change} required />
          <input name="password" aria-label="Temporary password" type="password" placeholder="Temporary password" minLength="8" autoComplete="new-password" value={form.password} onChange={change} required />
          <button className="admin-button">Add Staff</button>
        </form>
      )}

      {message && <p>{message}</p>}

      <div className="table-box">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {people.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.active ? 'Active' : 'Inactive'}</td>
                <td>
                  <button className="admin-button" onClick={() => send(`/api/admin/users/${p.id}`, 'PATCH', { active: !p.active })}>
                    {p.active ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManagePeople