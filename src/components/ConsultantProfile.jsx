import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import HospitalLayout from './HospitalLayout';

const ConsultantProfile = () => {
  const { id } = useParams(); // Get consultation ID from URL
  const [consultant, setConsultant] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/consultations/${id}`)
      .then(res => setConsultant(res.data))
      
      .catch(err => console.error('Error fetching consultation:', err));
      
  }, [id]);

  if (!consultant) {
    return <div>Loading...</div>;
  }

  return (
    <HospitalLayout>
      <div className="main-content">
        <div className="container mt-5" style={{ maxWidth: '1200px' }}>
          <h2 className="alert text-center mb-5" style={{ backgroundColor: '#0d6efd', color: 'white', borderRadius: '10px' }}>
            Consultant Profile
          </h2>

          <div className="bg-white p-4 rounded shadow profile-card mx-auto">
            <div className="row">
              {/* Personal Information */}
              <div className="col-md-6 mb-4">
                <div className="section-title text-primary fs-4 fw-semibold mb-3">Personal Information</div>
                <p><strong>Consultation No:</strong> {consultant.Consultation_No}</p>
                <p><strong>Patient Name:</strong> {consultant.Patient_Name}</p>
                <p><strong>Father Name:</strong> {consultant.Father_Name}</p>
                <p><strong>DOB:</strong> {consultant.Patient_Date_of_Birth}</p>
                <p><strong>Age:</strong> {consultant.Patient_Age}</p>
                <p><strong>Address:</strong> {consultant.Communication_Address}</p>
                <p><strong>Mobile:</strong> {consultant.Mobile_Number}</p>
                <p><strong>Alt No:</strong> {consultant.Alternative_Number}</p>
                <p><strong>Email:</strong> {consultant.Email_ID}</p>
              </div>

              {/* Consultation Info */}
              <div className="col-md-6 mb-4">
                <div className="section-title text-primary fs-4 fw-semibold mb-3">Consultation Info</div>
                <p><strong>Admission No:</strong> {consultant.Admission_No}</p>
                <p><strong>Date:</strong> {consultant.Consultation_Date}</p>
                <p><strong>Reference:</strong> {consultant.Reference}</p>
                <p><strong>Diagnosis:</strong> {consultant.Diagnosis}</p>
                <p><strong>Follow-up 1:</strong> {consultant.Followup_Date_1}</p>
                <p><strong>Follow-up 2:</strong> {consultant.Followup_Date_2}</p>
                <p><strong>Follow-up 3:</strong> {consultant.Followup_Date_3 || '-'}</p>
                <p><strong>Follow-up 4:</strong> {consultant.Followup_Date_4 || '-'}</p>
                <p><strong>Preferred Admission:</strong> {consultant.Preferred_Admission_Date}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default ConsultantProfile;
