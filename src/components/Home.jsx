import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <section className='container my-5 py-5'>
      <div className='row align-items-center py-4 my-3'>
        <div className='col-md-6'>
          <h1>Track Your Career Journey with Confidence</h1>
          <p> CareerFlow Intel helps you manage all your internship and job applications in one place. Stay organized, track status, and never miss an opportunity.</p>
          <Link  to="/get-started"  className="btn btn-warning">Get Started</Link>
        </div>
        <div className='col-md-6 text-center'>
          <img src="https://static.vecteezy.com/system/resources/previews/012/562/783/large_2x/two-business-people-working-together-with-smile-on-face-using-laptop-at-the-office-free-photo.jpg" className='img-fluid rounded' alt="" />
        </div>
      </div>
    </section>
  )
}

export default Home