import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout'; 
const ConsultationForm = () => {
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState({
    Consultation_No: '',
    Admission_No: '',
    Patient_Name: '',
    Father_Name: '',
    Patient_Date_of_Birth: '',
    Patient_Age: '',
    Communication_Address: '',
    Mobile_Number: '',
    Alternative_Number: '',
    Email_ID: '',
    Consultation_Fee: '',
    Consultation_Date: today,
    Reference: '',
    Diagnosis: '',
    Followup_Date_1: '',
    Followup_Date_2: '',
    Followup_Date_3: '',
    Followup_Date_4: '',
    Preferred_Admission_Date: today,
    Mode_of_Payment: '',
    narration: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'Patient_Date_of_Birth') {
      const dob = new Date(value);
      const age = new Date().getFullYear() - dob.getFullYear();
      const m = new Date().getMonth() - dob.getMonth();
      const calculatedAge = m < 0 || (m === 0 && new Date().getDate() < dob.getDate()) ? age - 1 : age;
      setFormData(prev => ({ ...prev, [name]: value, Patient_Age: calculatedAge }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };
const validateForm = () => {
  for (const key in formData) {
    if (formData[key] === '') {
      return false;
    }
  }
  return true;
};

  

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    alert('Please fill all the fields before submitting.');
    return;
  }

  try {
    const response = await axios.post('http://localhost:8000/api/consultations', formData);
    alert('Inserted successfully!');
    console.log('Response:', response.data);
    // Navigate to consultation details
    window.location.href = '/consultation_details'; // Or use React Router navigation
  } catch (error) {
    console.error('Error submitting form:', error);
    alert('Failed to insert. Please try again.');
  }
};


  return (
    <HospitalLayout>
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Consultation Form</li>
        </ol>
      </nav>

      <h2 className="alert text-center mb-4">Consultation Form</h2>
      <form className="form-container bg-white p-4 rounded shadow-sm" onSubmit={handleSubmit}>
        <div className="row g-3">
          {[
            ['Consultation_No', 'Consultation No:', 'text'],
            ['Admission_No', 'Admission No:', 'text'],
            ['Patient_Name', 'Patient Name:', 'text'],
            ['Father_Name', 'Father Name:', 'text'],
            ['Patient_Date_of_Birth', 'Patient Date of Birth:', 'date'],
            ['Patient_Age', 'Patient Age:', 'number'],
            ['Communication_Address', 'Communication Address:', 'textarea'],
            ['Mobile_Number', 'Mobile Number:', 'text'],
            ['Alternative_Number', 'Alternative Number:', 'text'],
            ['Email_ID', 'Email ID:', 'email'],
            ['Consultation_Fee', 'Consultation Fee:', 'number'],
            ['Consultation_Date', 'Consultation Date:', 'date'],
            ['Reference', 'Reference:', 'text'],
            ['Diagnosis', 'Diagnosis:', 'text'],
            ['Followup_Date_1', 'Followup Date 1:', 'date'],
            ['Followup_Date_2', 'Followup Date 2:', 'date'],
            ['Followup_Date_3', 'Followup Date 3:', 'date'],
            ['Followup_Date_4', 'Followup Date 4:', 'date'],
            ['Preferred_Admission_Date', 'Preferred Admission Date:', 'date'],
            ['narration', 'Narration', 'text']
          ].map(([name, label, type]) => (
            <div className="col-sm-6 col-md-3" key={name}>
              <div className="mb-3">
                <label htmlFor={name} className="form-label">{label}</label>
                {type === 'textarea' ? (
                  <textarea
                    className="form-control"
                    name={name}
                    id={name}
                    value={formData[name]}
                    rows="3"
                    onChange={handleChange}
                  />
                ) : (
                  <input
                    type={type}
                    className="form-control"
                    name={name}
                    id={name}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                )}
              </div>
            </div>
          ))}

          <div className="col-sm-6 col-md-3">
            <div className="mb-3">
              <label className="form-label">Mode of Payment:</label>
              <select
                className="form-control"
                name="Mode_of_Payment"
                value={formData.Mode_of_Payment}
                onChange={handleChange}
              >
                <option value="">SELECT</option>
                <option value="City_Union">City Union</option>
                <option value="axis">AXIS Bank</option>
                <option value="cash">Cash</option>
                <option value="icici">ICICI Bank</option>
                <option value="karur vysya bank">Karur Vysya Bank</option>
                <option value="Equitas_small_finance">Equitas Small Finance</option>
                <option value="md">MD</option>
                <option value="indian">Indian Bank</option>
                <option value="None">None</option>
              </select>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <button type="submit" className="btn btn-primary px-4 py-2">Submit</button>
        </div>
      </form>
    </div>
    </HospitalLayout>
  );
};

export default ConsultationForm;
