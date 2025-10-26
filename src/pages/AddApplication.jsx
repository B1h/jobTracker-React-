import React from 'react'
import Applicationform from '../components/Applicationform'

const AddApplication = ({addApplication}) => {

  const handleFormSubmit = (data) => {
    addApplication(data)
  alert("Application added successfully!")
  
  }
  return (
    <div className='container'>
      <h2 className='text-center py-5'>Add new application</h2>
      <Applicationform onSubmit={handleFormSubmit} />
    </div>
  )
}

export default AddApplication