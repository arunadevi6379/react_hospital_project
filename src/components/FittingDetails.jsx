// FittingAccessoriesTable.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout';

const FittingAccessoriesTable = () => {
  const [data, setData] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:8000/api/fitting-machine')
      .then((res) => {
        // Make sure we get an array
        const arr = Array.isArray(res.data) ? res.data : (Array.isArray(res.data.data) ? res.data.data : []);
        setData(arr);

        const total = arr.reduce((acc, row) => acc + parseFloat(row.Amount || 0), 0);
        setTotalAmount(total);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      setTimeout(() => {
        $('#fittingTable').DataTable();
      }, 100);
    }
  }, [data]);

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
          <ol className="breadcrumb bg-primary text-white">
            <li className="breadcrumb-item"><a href="/">Home</a></li>
            <li className="breadcrumb-item active" aria-current="page">Fitting/Accessories of Machine Details</li>
          </ol>
        </nav>

        <h3 className="text-center bg-primary text-white p-2 rounded">Fitting/Accessories of Machine</h3>

        <form action="/fitting-fetch" method="GET" className="d-flex align-items-center gap-2 mb-3">
          <label htmlFor="dt_from">From:</label>
          <input type="date" id="dt_from" className="form-control" name="dt_from" required />

          <label htmlFor="dt_to">To:</label>
          <input type="date" id="dt_to" className="form-control" name="dt_to" required />

          <button type="submit" className="btn btn-success">Filter</button>
        </form>

        <div className="text-end mb-3">
          <a href="/fitting_form" className="btn btn-success">
            <i className="fas fa-plus-square"></i> Add
          </a>
        </div>

        <div className="table-responsive">
          <table id="fittingTable" className="table table-striped table-bordered text-center">
            <thead className="bg-success text-white">
              <tr>
                <th>S.No</th>
                <th>Date</th>
                <th>Name</th>
                <th>Remarks</th>
                <th>Amount</th>
                <th>Pay Type</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{formatDate(row.Date)}</td>
                  <td>{row.Name}</td>
                  <td>{row.Remarks}</td>
                  <td>{parseFloat(row.Amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td>{row.Pay_Type}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td></td>
                <td>Total</td>
                <td></td>
                <td></td>
                <td><strong>₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default FittingAccessoriesTable;
