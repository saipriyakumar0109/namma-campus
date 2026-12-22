import { Link, NavLink, Outlet } from 'react-router'
import './StudentLayout.css'

function AdminLayout() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo">NAMMA CAMPUS</Link>
        <NavLink to="/admin" end>Dashboard</NavLink>
        <NavLink to="/admin/users">Manage Users</NavLink>
        <NavLink to="/admin/staff">Manage Staff</NavLink>
        <NavLink to="/admin/complaints">Manage Complaints</NavLink>
        <NavLink to="/admin/categories">Manage Categories</NavLink>
        <NavLink to="/admin/voice">Campus Voice Moderation</NavLink>
        <NavLink to="/admin/analytics">Analytics</NavLink>
        <Link to="/login">Log Out</Link>
      </aside>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
