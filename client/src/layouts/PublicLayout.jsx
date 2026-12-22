import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './PublicLayout.css'

function PublicLayout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location])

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