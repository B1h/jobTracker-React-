import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
     <nav className='navbar bg-dark py-3'>
       <div className="container-fluid">
          <Link className='navbar-brand fs-3 text-warning ms-3'> 
            CareerFlow Intel
          </Link>
          <div className='d-flex'>
            <Link className='btn btn-outline-warning me-2'>Home</Link>
            <Link className='btn btn-outline-warning me-2'>Add application</Link>
            <Link className='btn btn-outline-warning me-2'>Analytics</Link>
            <Link className='btn btn-outline-warning '>Settings</Link>

          </div>
       </div>
    </nav>
  )
}

export default Header