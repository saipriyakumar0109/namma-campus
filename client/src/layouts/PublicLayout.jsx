import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './PublicLayout.css'

function PublicLayout() {
  return (
    <div className="public-layout">
      <Navbar />
      <div className="public-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default PublicLayout