import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ProfileSetup = ({ saveProfile }) => {
    const [profileData, setProfileData] = useState({
        name: "",
        email: "",
        password: ""
    })
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target
        setProfileData({ ...profileData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        saveProfile(profileData)
        navigate('/applications')
    }
    return (
        <div className='container mt-4'>
            <h2 className='text-center'>Set up your profile</h2>
            <form onSubmit={handleSubmit} className='card p-4'>
                <div className="mb-3">
                    <label className="form-label">Candidate Name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={profileData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Email id</label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={profileData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={profileData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

<Link to="/add">
                    <button type='submit' className='btn btn-warning'>Save and Continue</button>
    
</Link>            </form>


        </div>
    )
}

export default ProfileSetup