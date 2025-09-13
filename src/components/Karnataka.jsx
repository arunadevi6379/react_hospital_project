import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 
const KarnatakaBankStatement = () => {
  const [records, setRecords] = useState([]);
  const [totalIn, setTotalIn] = useState(0);
  const [totalOut, setTotalOut] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:8000/api/karnataka-statement')
      .then(response => {
        setRecords(response.data.transactions);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  useEffect(() => {
    if (records.length > 0) {
      const table = $('#bankStatementTable').DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [10, 25, 50, 100],
        order: [[1, 'desc']],
        language: {
          lengthMenu: 'Display _MENU_ records per page',
          zeroRecords: 'No records found',
          info: 'Showing page _PAGE_ of _PAGES_',
          infoEmpty: 'No records available',
          infoFiltered: '(filtered from _MAX_ total records)'
        },
        rowCallback: function (row, data, index) {
          const pageInfo = this.api().page.info();
          const serialNo = pageInfo.start + index + 1;
          $('td:eq(0)', row).html(serialNo);
        }
      });

      return () => table.destroy();
    }
  }, [records]);

  useEffect(() => {
  const inSum = records.reduce((acc, cur) => acc + (parseFloat(cur.in_amount) || 0), 0);
  const outSum = records.reduce((acc, cur) => acc + (parseFloat(cur.out_amount) || 0), 0);
  setTotalIn(inSum);
  setTotalOut(outSum);
}, [records]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const d = date.toISOString().split('T')[0];
    const t = today.toISOString().split('T')[0];
    const y = yesterday.toISOString().split('T')[0];

    if (d === t) return 'Today';
    if (d === y) return 'Yesterday';
    return d;
  };

  return (
     <HospitalLayout>
    <div className="container mt-4">
      <h2 className="text-center text-primary">Karnataka Bank Transactions</h2>
      <div className="table-responsive">
        <table className="table table-bordered" id="bankStatementTable">
          <thead className="table-success">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>In-Amount</th>
              <th>Out-Amount</th>
              <th>Payment Type</th>
            </tr>
          </thead>
        <tbody>
  {records.map((rec, index) => (
    <tr key={index}>
      <td>{index + 1}</td>
      <td>{formatDate(rec.date)}</td>
      <td className="in-amount">
        {rec.in_amount !== null 
          ? parseFloat(rec.in_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 }) 
          : ''}
      </td>
      <td className="out-amount">
        {rec.out_amount !== null 
          ? parseFloat(rec.out_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 }) 
          : ''}
      </td>
      <td>{rec.type}</td>
    </tr>
  ))}
</tbody>

          <tfoot>
            <tr>
              <th colSpan="2">Total</th>
              <th id="total-in">{totalIn.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
              <th id="total-out">{totalOut.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
     </HospitalLayout>
  );
};

export default KarnatakaBankStatement;