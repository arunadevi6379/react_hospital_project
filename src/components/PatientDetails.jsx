import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout'; 
const PatientDetails = () => {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8000/api/patient')
      .then(response => {
        setPatients(response.data); // JSON array expected
      })
      .catch(error => {
        console.error('Error fetching patient data:', error);
      });
  }, []);
const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d)) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(patients);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Patients");
    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    XLSX.writeFile(workbook, `patient_data_${timestamp}.xlsx`);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["S.No", "Admission No", "Patient Name", "Mobile Number", "Diagnosis"];
    const tableRows = patients.map((p, index) => [
      index + 1,
      p.Admission_No,
      p.Patient_Name,
      p.Mobile_Number,
      p.Diagnosis
    ]);
    doc.autoTable({ head: [tableColumn], body: tableRows });
    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    doc.save(`patient_data_${timestamp}.pdf`);
  };

  const handleAddPatient = () => {
    navigate('/add-patient'); // Navigates to the Add Patient form
  };

  return (
     <HospitalLayout>
    <div className="container my-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Patient Details</li>
        </ol>
      </nav>

      <h2 className="text-center mb-4">Patient Details</h2>
      <hr />

      <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
        <a className="btn btn-info" href="/ip_op_income">
          <i className="fas fa-procedures"></i> IP/OP Income
        </a>
        <a className="btn btn-warning" href="/bank_deposit">
          <i className="fas fa-university"></i> Bank Deposit
        </a>
        <button className="btn btn-success" onClick={downloadExcel}>
          <i className="fas fa-file-excel"></i> Download Excel
        </button>
        <button className="btn btn-dark" onClick={downloadPDF}>
          <i className="fas fa-file-pdf"></i> Download PDF
        </button>
        <button className="btn btn-primary" onClick={handleAddPatient}>
          <i className="fas fa-plus-square"></i> Add Patient
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover text-center" id="patient_table">
          <thead className="table-dark">
            <tr>
              <th>S.No</th>
              <th>Admission No</th>
              <th>Patient Name</th>
              <th>Mobile Number</th>
              <th>Diagnosis</th>
              <th>Profile</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
              <tr key={patient.id}>
                <td>{index + 1}</td>
                <td>{patient.Admission_No}</td>
                <td>{patient.Patient_Name}</td>
                <td>{patient.Mobile_Number}</td>
                <td>{patient.Diagnosis}</td>
               <td>
 <Link to={`/patient_profile/${patient.id}?Admission_No=${patient.Admission_No}`}>
    <i className="fas fa-user-circle" style={{ fontSize: 30, color: '#000' }}></i>
  </Link>
</td>
<td>
<Link to={`/patient_payment_voucher/${patient.id}`}>
  <i className="fas fa-wallet" style={{ fontSize: 30, color: '#A31D1D' }}></i>
</Link>


</td>
              </tr>
            ))}
            {patients.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center">No patient data available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
     </HospitalLayout>
  );
};

export default PatientDetails;
