import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addApplication, getApplications } from '../services/api';

const Applicationform = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    location: "",
    status: "applied"
  });

  const [applications, setApplications] = useState([]);

  // Fetch existing applications on component mount
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getApplications(); // fetch all applications
        setApplications(data);
      } catch (err) {
        console.log("Error fetching applications:", err);
      }
    };
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.company || !formData.position || !formData.location) {
      alert("Please fill all fields");
      return;
    }

    // Check for duplicates
    const duplicate = applications.find(app =>
      app.company.toLowerCase() === formData.company.toLowerCase() &&
      app.position.toLowerCase() === formData.position.toLowerCase() &&
      app.location.toLowerCase() === formData.location.toLowerCase()
    );

    if (duplicate) {
      alert("This application has already been added!");
      return;
    }

    try {
      await addApplication(formData);
      alert("Application submitted successfully!");
      navigate("/applications");
    } catch (err) {
      console.log(err);
      alert("Error submitting application");
    }
  };

  return (
    <form className='form-container text-center' onSubmit={handleSubmit}>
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
        <label className='form-label'>Job position</label>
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
          placeholder='Enter preferred location'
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

      <button type='submit' className='btn btn-warning'>Submit Application</button>
    </form>
  );
};

export default Applicationform;
