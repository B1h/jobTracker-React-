import React from 'react'
import { useNavigate } from 'react-router-dom'

const Applicationtable = ({ data ,onStatusChange,onDelete }) => {
    const navigate = useNavigate()
    return (
        <div className='container my-4'>
            {data.length === 0 ? (
                <p>No applications submitted yet!</p>
            ) : (
                <table border="1" width="100%" className='table table-bordered text-center'>
                    <thead className='table-dark'>
                        <tr>
                            <th>Company</th>
                            <th>Position</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                            {data.map((app) => (
                                <tr key={app.id}>
                                    <td>{app.company}</td>
                                    <td>{app.position}</td>
                                    <td>{app.location}</td>

                                    <td>
                                        <select 
                                        value={app.status}
                                        onChange={(e)=>onStatusChange(app.id,e.target.value)}
                                        className='form-select'
                                        >
                                            <option value="Applied">Applied</option>
                                            <option value="Interview Scheduled">Interview Scheduled</option>
                                            <option value="Selected">Selected</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button className='btn btn-warning' onClick={()=>navigate(`/edit/${app.id}`)}>Edit</button>
                                        <button className='btn btn-danger ms-4' onClick={()=>onDelete(app.id)}>Delete</button>

                                    </td>
                                    
                                </tr>
                            ))}
                    </tbody>
                </table>
            )}

        </div>
    )
}

export default Applicationtable