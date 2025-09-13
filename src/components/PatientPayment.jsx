import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout'; 
const PatientPayment = () => {
  // Dummy data (replace with actual props or state later)
  const patient = {
    Upload_Image: 'https://via.placeholder.com/150',
    Consultation_No: 'CONS123',
    Patient_Name: 'Aruna Devi',
    Patient_Age: 32,
    Communication_Address: '123 Main Street, Chennai',
    Mobile_Number: '9876543210',
    Monthly_Fees: 100,
    Machine: 50,
    Paid_Monthly: 3100,
    Paid_Machine: 50,
  };

  const patient_payment = {
    Patient_Code: 'P12345',
    Date: '2025-08-01',
  };

  const totalAmount = (patient.Monthly_Fees * 31) + patient.Machine;
  const totalPaid = patient.Paid_Monthly + patient.Paid_Machine;
  const status = totalAmount === totalPaid ? 'Paid' : 'Pending';

  const amount = patient.Monthly_Fees * 31;
  const balance = amount - patient.Paid_Monthly;

  return (
    <HospitalLayout>
    <div className="container mt-5">
      <h1 className="h4 text-primary text-center">Patient Payment</h1>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className={`badge p-2 fs-5 ${status === 'Paid' ? 'bg-success' : 'bg-danger'}`}>
          {status}
        </span>
      </div>

      <div className="row mb-4">
        <div className="col-md-3 text-center">
          <img
            src={patient.Upload_Image}
            alt="Patient Profile"
            className="rounded-circle img-fluid mb-3"
            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
          />
          <p className="fw-bold mb-0 text-primary">Patient Profile:</p>
        </div>
        <div className="col-md-9">
          <div className="row">
            <div className="col-md-6">
              <p><strong className="text-capitalize">consultation no:</strong> {patient.Consultation_No}</p>
              <p><strong className="text-capitalize">patient name:</strong> {patient.Patient_Name}</p>
              <p><strong className="text-capitalize">patient age:</strong> {patient.Patient_Age}</p>
            </div>
            <div className="col-md-6">
              <p><strong className="text-capitalize">communication address:</strong> {patient.Communication_Address}</p>
              <p><strong className="text-capitalize">mobile number:</strong> {patient.Mobile_Number}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center">
          <thead className="table-light">
            <tr>
              <th>S.No</th>
              <th>Month</th>
              <th>Amount(₹)</th>
              <th>Paid</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{patient_payment.Patient_Code}</td>
              <td>{patient_payment.Date}</td>
              <td>{amount}</td>
              <td>{patient.Paid_Monthly}</td>
              <td>{balance}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </HospitalLayout>
  );
};

export default PatientPayment;
