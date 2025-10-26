import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { fetchApplicationById } from '../services/api'
import { updateApplication } from '../services/api'

const Edit = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        company: "",
        position: "",
        location: "",
        status: "applied"

    })

    useEffect(() => {
        const loadApplications = async () => {
            try {
                const response = await fetchApplicationById()
                setFormData(response.data)

            } catch (err) {
                console.log(err);
            }
        }
        loadApplications()
    }, [id])


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await updateApplication(id, formData)
            alert("application updated successfully..")
            navigate("/applications")

        } catch (err) {
            console.log(err);

        }


    };
    return (
        <form className='form-container text-center' onSubmit={handleSubmit}>
            <h2 className="text-center py-4">Edit Application</h2>
            <div className='my-4'>
                <label className='form-label'>Company name</label>
                <input
                    type="text"
                    name='company'
                    placeholder='Enter company name'
                    className='form-control'
                    value={formData.company}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className='my-4'>
                <label className='form-label'> Job position</label>
                <input
                    type="text"
                    name='position'
                    placeholder='Enter job position'
                    className='form-control'
                    value={formData.position}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className='my-4'>
                <label className='form-label'>Preferred Location</label>
                <input
                    type="text"
                    name='location'
                    placeholder='Enter preferred location '
                    className='form-control'
                    value={formData.location}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className='my-4'>
                <label className='form-label'>Status</label>
                <input
                    type="text"
                    name='status'
                    value={formData.status}
                    className='form-control'
                    readOnly
                />
            </div>

            <button type='submit' className='btn btn-warning'>Update Application</button>

        </form>
    )
}

export default Edit