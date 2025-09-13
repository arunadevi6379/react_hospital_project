import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 

const ICICIBankStatement = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    if (records.length > 0) {
      $('#lala').DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [200, 400],
        order: [[1, 'desc']],
        language: {
          lengthMenu: 'Display _MENU_ records per page',
          zeroRecords: 'No records found',
          info: 'Showing page _PAGE_ of _PAGES_',
          infoEmpty: 'No records available',
          infoFiltered: '(filtered from _MAX_ total records)'
        }
      });
      calculateTotalAmounts();
    }
  }, [records]);

  const fetchRecords = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/icici-statement'); // your Laravel API route
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching ICICI records:', error);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const format = (d) => d.toISOString().split('T')[0];

    if (format(date) === format(today)) return 'Today';
    if (format(date) === format(yesterday)) return 'Yesterday';
    return format(date);
  };

  const calculateTotalAmounts = () => {
    let inTotal = 0;
    let outTotal = 0;

    $('#lala tbody tr').each(function () {
      const inAmount = parseFloat($(this).find('.in-amount').text().replace(/,/g, '')) || 0;
      const outAmount = parseFloat($(this).find('.out-amount').text().replace(/,/g, '')) || 0;

      inTotal += inAmount;
      outTotal += outAmount;
    });

    document.getElementById('total-in').textContent = inTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
    document.getElementById('total-out').textContent = outTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 });
  };

  return (
    <HospitalLayout>
      <div className="container">
        <h2 className="text-center text-primary">ICICI Bank Expense Records</h2>
        <div className="table-responsive">
          <table id="lala" className="table table-bordered">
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
              {records.map((record, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{formatDate(record.payment_date)}</td>
                  <td className="in-amount">{record.in_amount ?? ''}</td>
                  <td className="out-amount">{record.out_amount ?? ''}</td>
                  <td>{record.type ?? '-'}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="2">Total</th>
                <th id="total-in"></th>
                <th id="total-out"></th>
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default ICICIBankStatement;
