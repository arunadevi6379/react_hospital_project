import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "react-bootstrap";
//import 'datatables.net-dt/css/jquery.dataTables.css';
import $ from "jquery";
import "datatables.net";
import HospitalLayout from "./HospitalLayout";

const PatientReminder = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/patient-reminders")
      .then(res => {
        setPatients(res.data.patients);

        // Initialize DataTable
        setTimeout(() => {
          $("#reminderTable").DataTable();
        }, 100);
      })
      .catch(err => console.log(err));
  }, []);

  // Calculate totals
  const totals = patients.reduce((acc, patient) => {
    acc.totalFee += patient.monthly_fee;
    acc.totalPaid += patient.paid;
    acc.totalRemaining += patient.remaining;
    return acc;
  }, { totalFee: 0, totalPaid: 0, totalRemaining: 0 });

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="text-center text-primary mb-4">Reminder Details</h2>

        <div className="row justify-content-center mb-4">
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="reminder_monthly" className="btn btn-danger w-100">
              <i className="fas fa-procedures"></i> Patient
            </a>
          </div>
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="machine_reminder" className="btn btn-primary w-100">
              <i className="fas fa-cogs"></i> Machine
            </a>
          </div>
          {/* <div className="col-md-2 col-sm-6 mb-2">
            <a href="room_reminder" className="btn btn-secondary w-100">
              <i className="bi bi-house-door"></i> Rooms
            </a>
          </div> */}
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="vendor_reminder" className="btn btn-success w-100">
              <i className="fas fa-users"></i> Vendor
            </a>
          </div>
        </div>

        <Table id="reminderTable" striped bordered hover responsive>
          <thead style={{ background: "green", color: "#fff" }}>
            <tr className="text-center">
              <th>S.No</th>
              <th>Admission No</th>
              <th>Patient Name</th>
              <th>Join Date</th>
              <th>Patient Payment</th>
              <th>Paid</th>
              <th>Remaining</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, idx) => {
              const joinDate = new Date(patient.consultation_date);
              const today = new Date();
              const yesterday = new Date(today);
              yesterday.setDate(today.getDate() - 1);

              let displayDate = joinDate.toLocaleDateString("en-GB");
              if (joinDate.toDateString() === today.toDateString()) displayDate = "Today";
              else if (joinDate.toDateString() === yesterday.toDateString()) displayDate = "Yesterday";

              return (
                <tr key={idx} className="text-center">
                  <td>{idx + 1}</td>
                  <td>{patient.admission_no}</td>
                  <td>{patient.patient_name}</td>
                  <td>{displayDate}</td>
                  <td>{patient.monthly_fee.toFixed(2)}</td>
                  <td>{patient.paid.toFixed(2)}</td>
                  <td>{patient.remaining.toFixed(2)}</td>
                  <td><span className="badge bg-danger p-2">Pending</span></td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="text-center">
              <td></td>
              <td></td>
              <td>Total</td>
              <td></td>
              <td>Rs.{totals.totalFee.toFixed(2)}</td>
              <td>Rs.{totals.totalPaid.toFixed(2)}</td>
              <td>Rs.{totals.totalRemaining.toFixed(2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </Table>
      </div>
    </HospitalLayout>
  );
};

export default PatientReminder;
