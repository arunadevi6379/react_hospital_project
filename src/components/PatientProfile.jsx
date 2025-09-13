import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

const PatientProfile = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/patient/${id}`)
      .then(res => {
        setPatient(res.data); // data is now a single object
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!patient) return <p>Patient not found</p>;

  return (
    <div className="container my-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Patient Profile</li>
        </ol>
      </nav>

      <h1 className="text-center mb-4 bg-primary text-white p-2 rounded">Patient Profile</h1>

      <div className="row g-4 p-3 bg-white rounded shadow">
        <div className="col-md-4 text-center">
          <img 
            src={patient?.Upload_Image || "/default-profile.png"} 
            alt="Patient" 
            className="rounded-circle" 
            width={150} 
            height={150} 
          />
          <p className="fw-bold text-primary mt-2">Patient Profile</p>
        </div>

        <div className="col-md-4">
          <p><span className="fw-bold">Consultation No:</span> {patient?.Consultation_No || 'N/A'}</p>
          <p><span className="fw-bold">Patient Name:</span> {patient?.Patient_Name || 'N/A'}</p>
          <p><span className="fw-bold">Father Name:</span> {patient?.Father_Name || 'N/A'}</p>
          <p><span className="fw-bold">Patient Date of Birth:</span> {patient?.Patient_Date_of_Birth || 'N/A'}</p>
          <p><span className="fw-bold">Patient Age:</span> {patient?.Patient_Age || 'N/A'}</p>
          <p><span className="fw-bold">Communication Address:</span> {patient?.Communication_Address || 'N/A'}</p>
          <p><span className="fw-bold">Mobile Number:</span> {patient?.Mobile_Number || 'N/A'}</p>
          <p><span className="fw-bold">Alternative Number:</span> {patient?.Alternative_Number || 'N/A'}</p>
          <p><span className="fw-bold">Email ID:</span> {patient?.Email_ID || 'N/A'}</p>
        </div>

        <div className="col-md-4">
          <p><span className="fw-bold">Admission No:</span> {patient?.Admission_No || 'N/A'}</p>
          <p><span className="fw-bold">Consultation Date:</span> {patient?.Consultation_Date || 'N/A'}</p>
          <p><span className="fw-bold">Reference:</span> {patient?.Reference || 'N/A'}</p>
          <p><span className="fw-bold">Diagnosis:</span> {patient?.Diagnosis || 'N/A'}</p>
          <p><span className="fw-bold">Machine Size:</span> {patient?.Machine_Size || 'N/A'}</p>
          <p><span className="fw-bold">Chest Belt Size:</span> {patient?.Chest_Belt_Size || 'N/A'}</p>
          <p><span className="fw-bold">LS Belt Size:</span> {patient?.LS_Belt_Size || 'N/A'}</p>
          <p><span className="fw-bold">Discharge Date:</span> {patient?.roomBooking?.Discharge_Date || "Room Not Booked"}</p>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
