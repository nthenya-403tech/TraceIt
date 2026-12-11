import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import BrowseItems from './pages/BrowseItems'
import ReportItem from './pages/ReportItem'
import MyClaims from './pages/MyClaims'
import Notifications from './pages/Notifications'
import './App.css'
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/items" element={<BrowseItems />} />
      <Route path="/report-lost" element={<ReportItem />} />
      <Route path="/report-found" element={<ReportItem />} />
      <Route path="/my-claims" element={<MyClaims />} />
      <Route path="/notifications" element={<Notifications />} />
    </Routes>
  )
}

export default App