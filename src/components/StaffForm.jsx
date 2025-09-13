import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout';

const StaffForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    Employee: '',
    Upload_Image: null,
    Designation: '',
    Age: '',
    Qualification: '',
    salary: '',
    Sex: '',
    Reference: '',
    Address: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    for (const key in formData) {
      payload.append(key, formData[key]);
    }

    try {
      const response = await axios.post('http://localhost:8000/api/add-staff', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert('Staff registered successfully');
      navigate('/staff_details'); // ✅ Auto-redirect
    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      alert('Failed to register staff');
    }
  };

  return (
    <HospitalLayout>
      <div className="container mt-5">
        <h2 className="alert alert-info text-center text-primary mb-4">Staff Register Form</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              {[
                { label: 'Name', name: 'Employee', type: 'text' },
                { label: 'Upload Image', name: 'Upload_Image', type: 'file' },
                { label: 'Designation', name: 'Designation', type: 'text' },
                { label: 'Age', name: 'Age', type: 'number' },
                { label: 'Qualification', name: 'Qualification', type: 'text' },
                { label: 'Salary', name: 'salary', type: 'text' },
                { label: 'Sex', name: 'Sex', type: 'text' },
                { label: 'Reference', name: 'Reference', type: 'text' },
              ].map(({ label, name, type }) => (
                <div className="mb-3" key={name}>
                  <label className="form-label">{label}:</label>
                  <input
                    type={type}
                    className="form-control"
                    name={name}
                    onChange={handleChange}
                    {...(type !== 'file' ? { value: formData[name] } : {})}
                  />
                </div>
              ))}

              <div className="mb-3">
                <label className="form-label">Address:</label>
                <textarea
                  className="form-control"
                  name="Address"
                  rows="3"
                  onChange={handleChange}
                  value={formData.Address}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default StaffForm;
