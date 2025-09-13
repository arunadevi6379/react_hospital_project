import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "react-bootstrap";
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from "jquery";
import "datatables.net";
import HospitalLayout from './HospitalLayout';

const ReminderPage = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
  axios.get("http://localhost:8000/api/machine-reminders")
    .then((res) => {
      console.log(res.data); // Inspect the response
      // Extract patients array
      setPatients(Array.isArray(res.data.patients) ? res.data.patients : []);
      setTimeout(() => {
        $("#reminderTable").DataTable();
      }, 100);
    })
    .catch(err => console.log(err));
}, []);

  const formatJoinDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString("en-GB");
  };

  let totalActual = 0, totalPaid = 0, totalRemaining = 0;

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="text-center text-primary mb-4">Reminder Details</h2>

        <div className="row justify-content-center mb-4">
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="reminder_monthly" className="btn btn-danger w-100">
              <i className="fas fa-procedures"></i>&nbsp; Patient
            </a>
          </div>
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="machine_reminder" className="btn btn-primary w-100">
              <i className="fas fa-cogs"></i>&nbsp; Machine
            </a>
          </div>
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="vendor_reminder" className="btn btn-success w-100">
              <i className="fas fa-users"></i>&nbsp; Vendor
            </a>
          </div>
        </div>

        <Table id="reminderTable" striped bordered hover responsive>
          <thead className="text-center" style={{ backgroundColor: "green", color: "#fff" }}>
            <tr>
              <th>S.No</th>
              <th>Admission No</th>
              <th>Patient Name</th>
              <th>Join Date</th>
              <th>Machine Payment</th>
              <th>Amount Paid</th>
              <th>Remaining Amount</th>
              <th>Status</th>
            </tr>
          </thead>
         <tbody>
  {patients.map((p, i) => {
    const paidAmount = Number(p.paid_machine) || 0;
    const remaining = Number(p.machine_payment) - paidAmount;

    if (remaining <= 0) return null;

    totalActual += Number(p.machine_payment);
    totalPaid += paidAmount;
    totalRemaining += remaining;

    return (
      <tr key={i}>
        <td>{i + 1}</td>
        <td>{p.admission_no}</td>
        <td>{p.Patient_name}</td>
        <td>{formatJoinDate(p.consultation_date)}</td>
        <td>{Number(p.machine_payment).toFixed(2)}</td>
        <td>{paidAmount.toFixed(2)}</td>
        <td>{remaining.toFixed(2)}</td>
        <td><span className="badge bg-danger p-2">Pending</span></td>
      </tr>
    );
  })}
</tbody>

          <tfoot>
            <tr>
              <td></td>
              <td>Total</td>
              <td></td>
              <td></td>
              <td>Rs.{totalActual.toFixed(2)}</td>
              <td>Rs.{totalPaid.toFixed(2)}</td>
              <td>Rs.{totalRemaining.toFixed(2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </Table>
      </div>
    </HospitalLayout>
  );
};

export default ReminderPage;
