import { Routes , Route } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import AddApplication from './pages/AddApplication'
import ApplicationList1 from './pages/ApplicationList1'
import { useState } from 'react'
import ProfileSetup from './pages/ProfileSetup'
import Edit from './pages/Edit'

function App() {
    const [profile,setProfile] = useState(null)
    const [applications,setApplications] = useState([])

    const saveProfile =(data)=>{
      setProfile(data)
    }

    const addApplication = (data)=>{
      setApplications([...applications,data])
    }
  

  return (
    <>
       <Routes>
        <Route path='/' element={<Landingpage />} />
         <Route path="/get-started" element={<ProfileSetup saveProfile={saveProfile} />} />
        <Route path='/add' element={<AddApplication addApplication={addApplication} />} />
        <Route path='/applications' element={<ApplicationList1 applications={applications} setApplications={setApplications} />} />
        <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </>
  )
}

export default App
