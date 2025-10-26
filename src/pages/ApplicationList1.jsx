import React from 'react'
import Applicationtable from '../components/Applicationtable'
import { fetchApplications, updateApplicationStatus } from '../services/api'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import { deleteApplication } from '../services/api'

const ApplicationList1 =()=>{
  const [applications,setApplications] = useState([])
  const navigate = useNavigate()


useEffect(()=>{
  loadApplications()
},[])

const loadApplications = async ()=>{
  try{
    const response = await fetchApplications()
    setApplications(response.data)
  }catch(err){
    console.log(err);
    
  }
}

const handleStatusChange = async(id,newStatus) => {
  try{
     await updateApplicationStatus(id,newStatus)
     loadApplications()
  }catch(err){
    console.log(err);
    
  }
  }
const handleDelete = async (id)=>{
  if(window.confirm("Are you sure you want to delete this application?")){
    try{
      await deleteApplication(id)
      setApplications(applications.filter(app=>app.id !==id))
      alert("Application deleted!")
    }catch(err){
      console.log(err);
      
    }
  }
}

  return (
    <div>
        <h2 className='text-center py-5'>All applications</h2>
        <Applicationtable data={applications} onStatusChange={handleStatusChange} onDelete={handleDelete}/>

        <div className='text-center'>
          <button className='btn btn-success mt-5' onClick={() => navigate('/add')}> +Add new application</button>
        </div>
    </div>
  )
}

export default ApplicationList1