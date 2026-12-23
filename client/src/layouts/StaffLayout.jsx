import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import Protected from '../components/Protected'
import LogoutButton from '../components/LogoutButton'
import './StudentLayout.css'

function StaffLayout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])

  return (
    <Protected role="staff">
      <div className="dashboard">
        <aside className="sidebar">
          <Link to="/" className="sidebar-logo">NAMMA CAMPUS</Link>
          <NavLink to="/staff" end>Dashboard</NavLink>
          <Link to="/staff/complaints">Assigned Complaints</Link>
          <Link to="/staff/complaints#update">Update Complaint Status</Link>
          <NavLink to="/staff/profile">My Profile</NavLink>
          <LogoutButton />
        </aside>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </Protected>
  )
}

export default StaffLayout