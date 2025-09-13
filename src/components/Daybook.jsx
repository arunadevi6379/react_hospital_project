import React, { useEffect, useState } from 'react';
import HospitalLayout from './HospitalLayout'; 
function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN'); // Format as dd/mm/yyyy
}

export default function DayBook() {
  const [dayBookData, setDayBookData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/daybook')  // Replace with your API URL
      .then(res => res.json())
      .then(data => {
        // Normalize and combine all arrays
        const combined = [
          // consultantPayments
          ...data.consultantPayments.map(item => ({
            Date: item.payment_date,
            Name: item.consultant_name,
            Type: 'Consultation',
            pay_in: parseFloat(item.amount) || 0,
            pay_out: 0,
          })),
          // expenses
          ...data.expenses.map(item => ({
            Date: item.Date,
            Name: item.Expense_Name,
            Type: 'Expenses',
            pay_in: 0,
            pay_out: parseFloat(item.Amount) || 0,
          })),
          // vendorPayments
          ...data.vendorPayments.map(item => ({
            Date: item.Date,
            Name: item.Name,
            Type: 'Vendors',
            pay_in: 0,
            pay_out: parseFloat(item.Amount) || 0,  // Adjust if your API uses another key
          })),
          // advanceAmounts
          ...data.advanceAmounts.map(item => ({
            Date: item.Consultation_Date || item.Date,
            Name: item.Patient_Name,
            Type: 'Advance',
            pay_in: parseFloat(item.Paid_Amount) || 0,
            pay_out: 0,
          })),
        ];

        setDayBookData(combined);
      })
      .catch(err => {
        console.error('Error fetching DayBook data:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  // Calculate totals
  const totalPayIn = dayBookData.reduce((sum, row) => sum + row.pay_in, 0);
  const totalPayOut = dayBookData.reduce((sum, row) => sum + row.pay_out, 0);

  if (loading) {
    return <div className="container mt-5">Loading DayBook data...</div>;
  }

  return (
    <HospitalLayout>
    <div className="container mt-5">
      <h2 className="text-center bg-primary my-4" style={{ color: '#fff', padding: '10px' }}>
        DayBook
      </h2>

      <table className="table table-bordered">
        <thead style={{ background: 'green', color: '#fff' }}>
          <tr>
            <th>Date</th>
            <th>Particular</th>
            <th>Type</th>
            <th>Pay-Out</th>
            <th>Pay-In</th>
          </tr>
        </thead>
        <tbody>
          {dayBookData.map((row, idx) => (
            <tr key={idx}>
              <td>{formatDate(row.Date)}</td>
              <td>{row.Name}</td>
              <td>{row.Type}</td>
              <td>{row.pay_out.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
              <td>{row.pay_in.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan={3} style={{ textAlign: 'right' }}>Total</th>
            <th>{totalPayOut.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</th>
            <th>{totalPayIn.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</th>
          </tr>
        </tfoot>
      </table>
    </div>
    </HospitalLayout>
  );
}
