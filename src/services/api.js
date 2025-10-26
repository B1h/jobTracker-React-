import axios from "axios"

const API_URL = "https://jobtracker-react-frontend-new.onrender.com/applications"
export const fetchApplications =  ()=> axios.get(API_URL)

export const addApplication = (data)=>axios.post(API_URL,data)
export const updateApplicationStatus =(id,newStatus)=>
axios.patch(`${API_URL}/${id}`,{status:newStatus})

export const fetchApplicationById = (id)=> axios.get(`${API_URL}/${id}`)
// edit
export const updateApplication = (id,data)=> axios.put(`${API_URL}/${id}`,data)
// delete
export const deleteApplication = (id)=>axios.delete(`${API_URL}/${id}`)
export const getApplications = async () => {
  const response = await axios.get(API_URL);
  return response.data;
}
