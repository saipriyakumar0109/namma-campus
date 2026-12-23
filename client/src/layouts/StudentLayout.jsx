import { Link, NavLink, Outlet } from 'react-router'
import './StudentLayout.css'
import Protected from '../components/Protected'
import LogoutButton from '../components/LogoutButton'

function StudentLayout() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo">NAMMA CAMPUS</Link>
        <NavLink to="/dashboard" end>Dashboard</NavLink>
        <NavLink to="/dashboard/complaints">My Complaints</NavLink>
        <NavLink to="/dashboard/submit">Submit Complaint</NavLink>
        <NavLink to="/dashboard/voice">Campus Voice</NavLink>
        <NavLink to="/dashboard/profile">My Profile</NavLink>
      </aside>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default StudentLayout