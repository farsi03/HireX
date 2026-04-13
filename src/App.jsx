
import './App.css'
import AdminDashboard from './components/AdminDashboard'
import ManageUsers from './components/ManageUsers'
import { Routes, Route } from 'react-router-dom'
import Applicants from './components/Applicants'
import EditUser from './components/EditUser' 
import Home from './components/Home' 
import Login from './components/Login'
import Register from './components/Register'
import StudentDashboard from './components/StudentDashboard'
import StudentProfile from './components/StudentProfile'
import JobListing from './components/JobListing'
import Ajobs from './components/Ajobs'
import Postjob from './components/Postjob'
import ProfileView from './components/ProfileView'


function App() {
  return (
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/studentdashboard' element={<StudentDashboard />} />
        <Route path='/profile' element={<StudentProfile />} />
        <Route path='/profileview' element={<ProfileView />} />
        <Route path='/jobs' element={<JobListing />} />
        <Route path='/manageusers' element={<ManageUsers />} />
        <Route path='/applicants' element={<Applicants />} />
        <Route path='/edit-user/:index' element={<EditUser />} />
        <Route path='/applied-jobs' element={<Ajobs />} />
        <Route path='/post-jobs' element={<Postjob />} />
      </Routes>
  )
}

export default App
