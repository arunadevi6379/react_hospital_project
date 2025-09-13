// WithdrawDepositDetails.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 
const WithdrawDepositDetails = () => {
  const [records, setRecords] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:8000/api/withdraw-deposit') // Replace with actual API endpoint
      .then((res) => {
        setRecords(res.data);
        const total = res.data.reduce((acc, row) => acc + parseFloat(row.Amount || 0), 0);
        setTotalAmount(total);
      });
  }, []);

  useEffect(() => {
    if (records.length > 0) {
      setTimeout(() => {
        $('#vendorTable').DataTable();
      }, 100);
    }
  }, [records]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return dateStr;
  };

  return (
     <HospitalLayout>
    <div className="container mt-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb bg-light">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Withdraw/Deposit Details</li>
        </ol>
      </nav>

      <h3 className="text-center bg-primary text-white p-2 rounded">Details</h3>

      <form action="/withdraw-fetch" method="GET" className="d-flex align-items-center gap-2 mb-3">
        <label htmlFor="dt_from">From:</label>
        <input type="date" id="dt_from" className="form-control" name="dt_from" required />

        <label htmlFor="dt_to">To:</label>
        <input type="date" id="dt_to" className="form-control" name="dt_to" required />

        <button type="submit" className="btn btn-success">Filter</button>
      </form>

      <div className="text-end mb-3">
        <a href="/withdraw_deposit_form" className="btn btn-success">
          <i className="fas fa-plus-square"></i> Add
        </a>
      </div>

      <div className="table-responsive">
        <table id="vendorTable" className="table table-striped table-bordered text-center">
          <thead className="bg-success text-white">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{formatDate(row.Date)}</td>
                <td>{row.Type}</td>
                <td>{row.from_acc}</td>
                <td>{row.to_acc}</td>
                <td>{parseFloat(row.Amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td></td>
              <td>Total</td>
              <td></td>
              <td></td>
              <td></td>
              <td><strong>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
     </HospitalLayout>
  );
};

export default WithdrawDepositDetails;
