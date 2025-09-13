import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 

const IndianBankStatement = () => {
  const [records, setRecords] = useState([]);
  const [totalIncome, setTotalIncome] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:8000/api/indian-statement')
      .then(response => {
        const data = response.data || [];
        setRecords(data);

        // Calculate total income from in_amount
        const total = data.reduce((acc, rec) => acc + (parseFloat(rec.in_amount) || 0), 0);
        setTotalIncome(total);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  useEffect(() => {
    if (records.length > 0) {
      const table = $('#expenseTable').DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [200, 400],
        order: [[1, "desc"]],
        language: {
          lengthMenu: "Display _MENU_ records per page",
          zeroRecords: "No records found",
          info: "Showing page _PAGE_ of _PAGES_",
          infoEmpty: "No records available",
          infoFiltered: "(filtered from _MAX_ total records)"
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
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

  const totalIn = records.reduce((acc, rec) => acc + (parseFloat(rec.in_amount) || 0), 0);
  const totalOut = records.reduce((acc, rec) => acc + (parseFloat(rec.out_amount) || 0), 0);

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="text-center text-primary">INDIAN Bank Expense Records</h2>
        <h4 className="text-end text-success">
          Total Income: ₹{totalIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </h4>
        <div className="table-responsive">
          <table className="table table-bordered" id="expenseTable">
            <thead className="table-success">
              <tr>
                <th>S.No</th>
                <th>Date</th>
                <th>In Amount</th>
                <th>Out Amount</th>
                <th>Narrator</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{formatDate(rec.date)}</td>
                  <td className="in-amount">{rec.in_amount ?? ''}</td>
                  <td className="out-amount">{rec.out_amount ?? ''}</td>
                  <td>{rec.type ?? '-'}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="2">Total</th>
                <th>{totalIn.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
                <th>{totalOut.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default IndianBankStatement;
