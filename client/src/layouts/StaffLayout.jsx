import { Link, Outlet } from 'react-router'
import './StudentLayout.css'

function StaffLayout() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo">NAMMA CAMPUS</Link>
        <Link to="/staff">Dashboard</Link>
        <a href="#assigned">Assigned Complaints</a>
        <a href="#update">Update Status</a>
        <Link to="/staff/profile">My Profile</Link>
        <Link to="/login">Log Out</Link>
      </aside>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default StaffLayout