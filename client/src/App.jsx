import { Routes, Route } from 'react-router'
import PublicLayout from './layouts/PublicLayout'
import StudentLayout from './layouts/StudentLayout'
import StaffLayout from './layouts/StaffLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import SubmitComplaint from './pages/SubmitComplaint'
import MyComplaints from './pages/MyComplaints'
import ComplaintDetails from './pages/ComplaintDetails'
import CampusVoice from './pages/CampusVoice'
import SubmitIdea from './pages/SubmitIdea'
import StaffHome from './pages/StaffHome'
import StaffDashboard from './pages/StaffDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ManagePeople from './pages/ManagePeople'
import ManageComplaints from './pages/ManageComplaints'
import ManageCategories from './pages/ManageCategories'
import ModerateVoice from './pages/ModerateVoice'
import Analytics from './pages/Analytics'
import Profile from './pages/Profile'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route path="/dashboard" element={<StudentLayout />}>
        <Route index element={<StudentDashboard />} />
        <Route path="submit" element={<SubmitComplaint />} />
        <Route path="complaints" element={<MyComplaints />} />
        <Route path="complaints/:id" element={<ComplaintDetails />} />
        <Route path="voice" element={<CampusVoice />} />
        <Route path="voice/new" element={<SubmitIdea />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<h1>Coming soon</h1>} />
      </Route>

      <Route path="/staff" element={<StaffLayout />}>
        <Route index element={<StaffHome />} />
        <Route path="complaints" element={<StaffDashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<h1>Coming soon</h1>} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<ManagePeople key="users" type="students" />} />
        <Route path="staff" element={<ManagePeople key="staff" type="staff" />} />
        <Route path="complaints" element={<ManageComplaints />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="voice" element={<ModerateVoice />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="*" element={<h1>Coming soon</h1>} />
      </Route>
    </Routes>
  )
}

export default App