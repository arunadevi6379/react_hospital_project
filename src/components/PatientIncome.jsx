import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
//import 'datatables.net-dt/css/jquery.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout';

const PatientIncome = () => {
  const [patients, setPatients] = useState([]);
  const [paidCount, setPaidCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  // Fetch data from Laravel API
  useEffect(() => {
    axios.get('http://localhost:8000/api/patient-income')
      .then(res => {
        setPatients(res.data || []);
        updateTiles(res.data || []);
      })
      .catch(err => console.error(err));
  }, []);

  // Initialize DataTable after data load
  useEffect(() => {
    if (patients.length === 0) return;
    const table = $('#patientTable').DataTable({
      destroy: true,
      paging: true,
      searching: true,
      ordering: true,
      info: true,
      lengthMenu: [10, 25, 50, 100],
      order: [[1, 'asc']],
      rowCallback: function(row, data, index){
        $('td:eq(0)', row).html(index + 1);
      }
    });

    return () => table.destroy();
  }, [patients]);

  // Update Paid / Pending counts
  const updateTiles = (data) => {
    let paid = 0, pending = 0;
    data.forEach(p => {
      if (p.balance === 0) paid++;
      else pending++;
    });
    setPaidCount(paid);
    setPendingCount(pending);
  };

  // Format date as Today / Yesterday / YYYY-MM-DD
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    if (isNaN(date)) return dateStr;

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const d = date.toISOString().split('T')[0];
    if (d === today.toISOString().split('T')[0]) return 'Today';
    if (d === yesterday.toISOString().split('T')[0]) return 'Yesterday';
    return d;
  };

  const totalActual = patients.reduce((acc, p) => acc + (parseFloat(p.actual_fee) || 0), 0);
  const totalPaid = patients.reduce((acc, p) => acc + (parseFloat(p.paid_amount) || 0), 0);
  const totalBalance = patients.reduce((acc, p) => acc + (parseFloat(p.balance) || 0), 0);

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h1 className="text-center bg-primary text-white mb-4 p-2">Patient Income</h1>

        <div className="row mb-3 justify-content-end">
          <div className="col-auto">
            <div className="card text-white bg-success shadow-sm" style={{minWidth:'120px'}}>
              <div className="card-body text-center p-2">
                <div>Paid</div>
                <div style={{fontSize:'1.2rem'}}>{paidCount}</div>
              </div>
            </div>
          </div>
          <div className="col-auto">
            <div className="card text-white bg-danger shadow-sm" style={{minWidth:'120px'}}>
              <div className="card-body text-center p-2">
                <div>Pending</div>
                <div style={{fontSize:'1.2rem'}}>{pendingCount}</div>
              </div>
            </div>
          </div>
          <div className="col-auto">
            <div className="card text-white shadow-sm" style={{minWidth:'120px', backgroundColor:'deeppink'}}>
              <div className="card-body text-center p-2">
                <div>Total</div>
                <div style={{fontSize:'1.2rem'}}>{patients.length}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered text-center" id="patientTable">
            <thead style={{background:'green', color:'#fff'}}>
              <tr>
                <th>ID No</th>
                <th>Name</th>
                <th>Actual Fees</th>
                <th>Consultation Date</th>
                <th>Payment Mode</th>
                <th>Paid Amount</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p, i) => (
                <tr key={i}>
                  <td>{i+1}</td>
                  <td>{p.name}</td>
                  <td>{p.actual_fee.toLocaleString()}</td>
                  <td>{formatDate(p.consultation_date)}</td>
                  <td>{p.payment_mode || '-'}</td>
                  <td>{p.paid_amount.toLocaleString()}</td>
                  <td>{p.balance.toLocaleString()}</td>
                  <td>
                    <button className={`btn btn-sm ${p.balance===0 ? 'btn-success':'btn-danger'}`}>
                      {p.status}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th></th>
                <th>Total</th>
                <th>Rs.{totalActual.toLocaleString()}</th>
                <th></th>
                <th></th>
                <th>Rs.{totalPaid.toLocaleString()}</th>
                <th>Rs.{totalBalance.toLocaleString()}</th>
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default PatientIncome;
