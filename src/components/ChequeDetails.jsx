import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 

export default function ChequeDetails() {
  const [cheques, setCheques] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/cheque_data')
      .then(res => res.json())
      .then(data => {
        setCheques(data);
        setTimeout(() => {
          if ($.fn.DataTable.isDataTable('#mTable')) {
            $('#mTable').DataTable().destroy();
          }
          $('#mTable').DataTable({
            paging: true,
            searching: true,
            ordering: true,
            info: true,
            lengthChange: false,
            pageLength: 500
          });
        }, 100);
      });
  }, []);

  const getDateLabel = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const formatted = date.toISOString().split('T')[0];
    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (formatted === todayStr) return 'Today';
    if (formatted === yesterdayStr) return 'Yesterday';
    return formatted;
  };

  const totalCleared = cheques.reduce(
    (sum, c) => sum + (c.Status === 'cleared' ? parseFloat(c.Amount) : 0), 0
  );
  const totalUncleared = cheques.reduce(
    (sum, c) => sum + (c.Status !== 'cleared' ? parseFloat(c.Amount) : 0), 0
  );

  return (
    <HospitalLayout>
      <div className="container my-5">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb" style={{ background: '#e9ecef', padding: '10px', borderRadius: '5px' }}>
            <li className="breadcrumb-item"><a href="#" style={{ textDecoration: 'none' }}>Home</a></li>
            <li className="breadcrumb-item active" aria-current="page">Cheque Details</li>
          </ol>
        </nav>

        <h1 className="text-center header-title mb-4" style={{ color: '#fff', backgroundColor: '#007bff', padding: '10px', borderRadius: '5px' }}>
          Cheque Details
        </h1>

        <form action="cheque_fetch.php" method="GET">
          <div className="d-flex align-items-center mb-3">
            <label htmlFor="dt_from" className="mr-2">From:</label>
            <input type="date" id="dt_from" className="form-control mr-2" name="dt_from" required />
            <label htmlFor="dt_to" className="mr-2">To:</label>
            <input type="date" id="dt_to" className="form-control mr-2" name="dt_to" required />
            <button id="gobutton" type="submit" className="btn btn-primary">Filter</button>
          </div>
        </form>

        <div className="table-responsive">
          <Link to="/cheque_form" className="btn btn-primary mb-2">
            <i className="fas fa-plus-square"></i>&nbsp; Add
          </Link>
          <table id="mTable" className="table table-bordered table-hover">
            <thead className="table-header" style={{ background: '#1B4B36', color: '#fff' }}>
              <tr>
                <th>S.No</th>
                <th>Sign Date</th>
                <th>Bank Name</th>
                <th>Chq No</th>
                <th>Chq Date</th>
                <th>Cleared Amount</th>
                <th>Uncleared Amount</th>
                <th>Particular</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cheques.map((row, index) => {
                const cleared = row.Status === 'cleared' ? parseFloat(row.Amount) : 0;
                const uncleared = row.Status !== 'cleared' ? parseFloat(row.Amount) : 0;

                return (
                  <tr key={row.id}>
                    <td>{index + 1}</td>
                    <td>{row.Sign_Date}</td>
                    <td>{row.bank}</td>
                    <td>{row.Cheque_No}</td>
                    <td>{getDateLabel(row.Cheque_Date)}</td>
                    <td>{cleared.toFixed(2)}</td>
                    <td className={uncleared > 0 ? 'uncleared-amount text-danger fw-bold' : ''}>
                      {uncleared.toFixed(2)}
                    </td>
                    <td>{row.Particular}</td>
                    <td>
                     <Link
  to={`/cheque_edit/${row.id}`}  // pass the cheque id as a URL param
  className="btn btn-warning btn-sm"
  onClick={(e) => {
    if (!window.confirm('Are you sure you want to edit this payment?')) {
      e.preventDefault();
    }
  }}
>
  <i className="bi bi-pencil-square"></i>
</Link>

                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="5" className="text-end">Total</th>
                <th>{totalCleared.toFixed(2)}</th>
                <th className={totalUncleared > 0 ? 'text-danger fw-bold' : ''}>{totalUncleared.toFixed(2)}</th>
                <th colSpan="2"></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
}
