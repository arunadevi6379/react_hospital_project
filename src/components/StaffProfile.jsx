import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const StaffProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [staff, setStaff] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/staff_view/${id}`)
      .then(res => setStaff(res.data))
      .catch(err => console.error('Error fetching staff data:', err));
  }, [id]);

  const handleResignation = () => {
  if (!staff) return;

  if (window.confirm("Are you sure you want to resign this staff member?")) {
    axios.delete(`http://localhost:8000/api/resign-staff/${staff.id}`)
      .then(() => {
        alert("Staff resigned successfully.");
        navigate('/staff-details');
      })
      .catch(err => {
        console.error('Error processing resignation:', err);
        if (err.response && err.response.data.message) {
          alert("Resignation failed: " + err.response.data.message);
        } else {
          alert("Resignation failed. Please try again.");
        }
      });
  }
};


  if (!staff) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2 className="text-center bg-primary text-white py-2">Staff Profile</h2>
      <div className="card shadow p-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <p><strong>Name:</strong> {staff.Employee}</p>
              <p><strong>Designation:</strong> {staff.Designation}</p>
              <p><strong>Age:</strong> {staff.Age}</p>
              <p><strong>Qualification:</strong> {staff.Qualification}</p>
              <p><strong>Sex:</strong> {staff.Sex}</p>
              <p><strong>Reference:</strong> {staff.Reference}</p>
              <p><strong>Address:</strong> {staff.Address}</p>

              <button className="btn btn-primary mt-3 me-2" onClick={() => navigate('/staff_details')}>
                Back to Staff List
              </button>

              <button className="btn btn-danger mt-3" onClick={handleResignation}>
                Resignation to Staff
              </button>
            </div>

            <div className="col-md-4 d-flex justify-content-center align-items-center">
              <img
                src={`http://localhost:8000/staff_uploads/${staff.Upload_Image}`}
                alt="Profile"
                className="rounded-circle"
                style={{
                  width: '150px',
                  height: '150px',
                  objectFit: 'cover',
                  border: '2px solid #007bff'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffProfile;
