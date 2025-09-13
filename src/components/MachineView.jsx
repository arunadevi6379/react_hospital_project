import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const MachinePayment = ({ admissionNo }) => {
  const [patient, setPatient] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/patient/${admissionNo}/machine-payments`
        );
        setPatient(res.data.patient);
        setPayments(res.data.payments);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchData();
  }, [admissionNo]);

  if (loading) return <p>Loading...</p>;
  if (!patient) return <p>Patient not found</p>;

  const totalMachine = patient.Machine;
  const paidMachine = patient.Paid_Machine;
  const balanceMachine = totalMachine - paidMachine;

  return (
    <div className="container mt-5">
      <h1 className="h4 bg-primary text-center text-white p-2">
        Patient Machine Payment
      </h1>

      <div className="d-flex justify-content-between align-items-center mb-4">
        {balanceMachine === 0 ? (
          <span className="badge bg-success p-2">Paid</span>
        ) : (
          <span className="badge bg-warning text-dark p-2">Pending</span>
        )}
      </div>

      <div className="row mb-4 p-3 bg-white rounded shadow">
        <div className="col-md-3 text-center">
          <img
            src={patient.Upload_Image}
            alt="Patient Profile"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "150px", height: "150px", objectFit: "cover" }}
          />
          <p className="fw-bold text-primary mb-0">Patient Profile</p>
        </div>
        <div className="col-md-9">
          <div className="row">
            <div className="col-md-6">
              <p>
                <strong>Consultation No:</strong> {patient.Consultation_No}
              </p>
              <p>
                <strong>Name:</strong> {patient.Patient_Name}
              </p>
              <p>
                <strong>Age:</strong> {patient.Patient_Age}
              </p>
            </div>
            <div className="col-md-6">
              <p>
                <strong>Address:</strong> {patient.Communication_Address}
              </p>
              <p>
                <strong>Mobile:</strong> {patient.Mobile_Number}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive mt-3">
        <table className="table table-bordered text-center">
          <thead className="table-light">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Amount (₹)</th>
              <th>Paid</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => {
              const balance = totalMachine - payment.Amount;
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{payment.Date}</td>
                  <td>{totalMachine.toFixed(2)}</td>
                  <td>{payment.Amount.toFixed(2)}</td>
                  <td>{balance.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MachinePayment;
