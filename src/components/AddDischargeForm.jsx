// src/components/AddDischargeForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout';
import axios from "axios";
const AddDischargeForm = () => {
  const [patientCode, setPatientCode] = useState('');
  const [patientName, setPatientName] = useState('');
  const [narrator, setNarrator] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const navigate = useNavigate();

const handlePatientCodeChange = async (e) => {
  const code = e.target.value;
  setPatientCode(code);

  if (!code) return;

  try {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/patient-name",
      { Patient_Code: code }, // exact key Laravel expects
      { headers: { "Accept": "application/json" } }
    );
    setPatientName(res.data.name);
  } catch (err) {
    console.error("Error fetching patient name:", err);
    setPatientName("");
    alert(err.response?.data?.message || "Failed to fetch patient name");
  }
};


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:8000/api/discharge-info",
      {
        Patient_Code: patientCode,
        Patient_Name: patientName,
        Date: date,
        Narrator: narrator
      },
      { headers: { "Accept": "application/json" } }
    );

    alert("Discharge submitted successfully!");
    navigate("/admission-discharge");
  } catch (err) {
    console.error("Submit error:", err.response || err);
    alert(err.response?.data?.message || "Something went wrong.");
  }
};


  return (
    <HospitalLayout>
      <div className="container mt-5 d-flex justify-content-center">
        <div className="col-md-8">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Discharge Form</li>
            </ol>
          </nav>

          <h2 className="alert text-center mb-4">Discharge Form</h2>

          <form className="form-container bg-white p-4 shadow rounded" onSubmit={handleSubmit}>
            <div className="row g-3 justify-content-center">
              <div className="col-md-6">
                <label htmlFor="patientcode" className="form-label fw-bold">Admission No:</label>
                <input
                  type="text"
                  className="form-control"
                  id="patientcode"
                  name="Patient_Code"
                  required
                  value={patientCode}
                  onChange={handlePatientCodeChange}
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="patientName" className="form-label fw-bold">Patient Name:</label>
                <input
                  type="text"
                  className="form-control"
                  id="patientName"
                  name="Patient_Name"
                  value={patientName}
                  readOnly
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="date" className="form-label fw-bold">Date:</label>
                <input
                  type="date"
                  className="form-control"
                  id="date"
                  name="Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="narrator" className="form-label fw-bold">Narrator:</label>
                <textarea
                  className="form-control"
                  id="narrator"
                  name="Narrator"
                  rows="3"
                  value={narrator}
                  onChange={(e) => setNarrator(e.target.value)}
                ></textarea>
              </div>
            </div>

            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary px-4 py-2">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default AddDischargeForm;
