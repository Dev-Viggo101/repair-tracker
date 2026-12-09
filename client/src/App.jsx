import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ReferenceForm from './features/tracking/referenceForm'
import StaffRepairs from './features/repairs/staff/StaffRepairs'

function App() {
  return (
    <BrowserRouter>

      <nav className='top-nav'>

        <Link to="/">Customer Lookup</Link>
        <Link to="/repairs/staff">Staff Dashboard</Link>

      </nav>

      <Routes>

        <Route path="/" element={<ReferenceForm />} />
        <Route path="repairs/staff" element={<StaffRepairs />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
