import { Toaster } from 'react-hot-toast'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './Components/Register'
import Login from './Components/Login'
import Dashboard from './Components/Dashboard'
import StudentEve from './Components/StudentEve'

function App() {
  return (
    <BrowserRouter>
      <Toaster position='top-right' reverseOrder={false} />
      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        {/* Updated path to match your browser URL */}
        <Route path='/student' element={<StudentEve />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App