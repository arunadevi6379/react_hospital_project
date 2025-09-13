// src/components/AdmissionDischargePage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout';

const AdmissionDischargePage = () => {
  const [admissions, setAdmissions] = useState([]);
  const [discharges, setDischarges] = useState([]);
  const [activeTab, setActiveTab] = useState('admissions');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdmissions();
    fetchDischarges();
  }, []);

  const fetchAdmissions = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/admissions');
      // Only active admissions
      const activeAdmissions = res.data.filter((row) => row.Booking_Status !== 'discharged');
      setAdmissions(activeAdmissions);
    } catch (err) {
      console.error('Error fetching admissions:', err);
    }
  };

  const fetchDischarges = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/discharges');
      setDischarges(res.data);
    } catch (err) {
      console.error('Error fetching discharges:', err);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toISOString().split('T')[0];
  };

  return (
    <HospitalLayout>
      <div className="container my-4">
        {/* Date Filter */}
        <form className="d-flex justify-content-center align-items-center mb-3 gap-3">
          <div className="form-group">
            <label>From:</label>
            <input type="date" name="dt_from" className="form-control" required />
          </div>
          <div className="form-group">
            <label>To:</label>
            <input type="date" name="dt_to" className="form-control" required />
          </div>
          <button type="submit" className="btn btn-primary mt-4">Filter</button>
        </form>

        {/* Tabs */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'admissions' ? 'active' : ''}`}
                onClick={() => setActiveTab('admissions')}
              >
                Admissions
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'discharges' ? 'active' : ''}`}
                onClick={() => setActiveTab('discharges')}
              >
                Discharged Rooms
              </button>
            </li>
          </ul>

          <button className="btn btn-primary" onClick={() => navigate('/add-discharge')}>
            <i className="fas fa-plus-square"></i> Add Discharge
          </button>
        </div>

        <div className="tab-content mt-3">
          {/* Admissions Table */}
          {activeTab === 'admissions' && (
            <div className="tab-pane active">
              <h3 className="text-center mb-3">
                {new Date().toLocaleString('default', { month: 'long' })} Month Admissions
              </h3>
              <table className="table table-bordered table-hover table-responsive">
                <thead className="table-success text-white bg-success">
                  <tr>
                    <th>S.No</th>
                    <th>Date</th>
                    <th>Patient Name</th>
                    <th>Diagnosis</th>
                    {/* <th>Profile</th> */}
                  </tr>
                </thead>
                <tbody>
                  {admissions.map((row, idx) => (
                    <tr key={row.id}>
                      <td>{idx + 1}</td>
                      <td>{formatDate(row.Consultation_Date)}</td>
                      <td>{row.Patient_Name}</td>
                      <td>{row.Diagnosis}</td>
                      {/* <td>
                        <a href={`/patient-profile/${row.id}`} className="btn btn-outline-primary btn-sm">
                          <i className="fas fa-user"></i>
                        </a>
                      </td> */}
                    </tr>
                  ))}
                  {admissions.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center">No active admissions</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Discharges Table */}
          {activeTab === 'discharges' && (
            <div className="tab-pane active">
              <h3 className="text-center mb-3">
                {new Date().toLocaleString('default', { month: 'long' })} Month Discharged Rooms
              </h3>
              <table className="table table-bordered table-hover table-responsive">
                <thead className="table-success text-white bg-success">
                  <tr>
                    <th>S.No</th>
                    <th>Date</th>
                    <th>Patient Name</th>
                    <th>Narrator</th>
                  </tr>
                </thead>
                <tbody>
                  {discharges.map((row, idx) => (
                    <tr key={row.id}>
                      <td>{idx + 1}</td>
                      <td>{formatDate(row.Date)}</td>
                      <td>{row.Patient_Name}</td>
                      <td>{row.Narrator}</td>
                    </tr>
                  ))}
                  {discharges.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center">No discharged patients</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </HospitalLayout>
  );
};

export default AdmissionDischargePage;
