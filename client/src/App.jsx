import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ReferenceForm from './features/tracking/referenceForm'
import StaffRepairs from './features/repairs/staff/StaffRepairs'
import { initial_repairs } from './data/repairsData'

function App() {

  const [repairs, setRepairs] = useState(initial_repairs)

  const handleAddRepair = (newJob) => {
    setRepairs((prevRepairs) => [newJob, ...prevRepairs])
  }

  return (
    <BrowserRouter>

      <title>BC Device Repair</title>

      <nav className='top-nav'>

        <Link to="/">Customer Lookup</Link>
        <Link to="/repairs/staff">Staff Dashboard</Link>

      </nav>

      <Routes>

        <Route path="/" element={<ReferenceForm repairs={repairs}/>} />
        <Route path="repairs/staff" element={<StaffRepairs repairs={repairs} onAddRepair={handleAddRepair}/>} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
