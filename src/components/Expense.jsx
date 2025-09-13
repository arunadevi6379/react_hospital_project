import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import 'datatables.net-dt/css/dataTables.dataTables.css';
import "datatables.net";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import HospitalLayout from './HospitalLayout'; 
// Required global jQuery for DataTables
window.$ = $;

function ExpenseTable() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    // Fetch current month's expenses
    axios.get("http://localhost:8000/api/expenses")
      .then(res => setExpenses(res.data))
      .catch(err => alert("Failed to fetch data"));

    // Wait for data then initialize DataTable
    setTimeout(() => {
      $('#Mytable').DataTable({
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthChange: true,
        pageLength: 200
      });
    }, 500);
  }, []);

  useEffect(() => {
    calculateTotalPayOut();
  }, [expenses]);

  const formatDateLabel = (dateString) => {
    const consultDate = new Date(dateString).toISOString().slice(0, 10);
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (consultDate === today) return "Today";
    if (consultDate === yesterday) return "Yesterday";
    return consultDate;
  };

  const calculateTotalPayOut = () => {
    const sum = expenses.reduce((acc, curr) => acc + parseFloat(curr.Amount || 0), 0);
    document.getElementById("pay_out").textContent = sum.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({ html: "#Mytable" });
    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    doc.save(`table_${timestamp}.pdf`);
  };

  const downloadExcel = () => {
    const wb = XLSX.utils.table_to_book(document.getElementById("Mytable"), { sheet: "Sheet1" });
    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    XLSX.writeFile(wb, `table_${timestamp}.xlsx`);
  };

  return (
     <HospitalLayout>
    <>
    
      <div className="main-content">
        {/* Navbar + Scroller would go here if React version exists */}
        <div className="container mt-5">
          <h2 className="bg-primary text-center mb-4" style={{ color: "#fff", padding: "10px" }}>Expense</h2>

          <form action="expense_fetch.php" method="GET">
            <div className="d-flex align-items-center mb-3">
              <label htmlFor="dt_from" className="mr-2">From:</label>
              <input type="date" id="dt_from" className="form-control mr-2" name="dt_from" required />

              <label htmlFor="dt_to" className="mr-2">To:</label>
              <input type="date" id="dt_to" className="form-control mr-2" name="dt_to" required />

              <button id="gobutton" type="submit" className="btn btn-primary">Filter</button>
            </div>
          </form>

          <a href="expense_form" className="btn btn-primary">
            <span className="btn-label">
              <i className="fas fa-plus-square"></i>
            </span> Add Expense
          </a>
          <br /><br />

          <div className="row g-4 text-center">
            <div className="col-md-2 col-sm-6">
              <a className="btn btn-primary w-100 p-3" href="previous_month_balance">
                <i className="bi bi-wallet2"></i> Previous Month Balance
              </a>
            </div>
            <div className="col-md-2 col-sm-6">
              <a className="btn btn-danger w-100 p-3" href="main_expense">
                <i className="bi bi-currency-dollar"></i> Expenses
              </a>
            </div>
            <div className="col-md-2 col-sm-6">
              <a className="btn btn-primary w-100 p-3" href="md">
                <i className="bi bi-person-badge"></i> MD Expenses
              </a>
            </div>
          </div>
          <hr />

          <div className="row mb-4">
            <div className="col-md-4"></div>
            <div className="col-md-4 col-12 text-md-end text-center">
              <button className="btn btn-danger me-2" onClick={downloadPDF}>Download PDF</button>
              <button className="btn btn-success" onClick={downloadExcel}>Download Excel</button>
            </div>
          </div>

          <table id="Mytable" className="table table-bordered" style={{ marginBottom: "50px" }}>
            <thead style={{ background: "#0D4715", color: "#fff" }}>
              <tr>
                <th>S.NO</th>
                <th>Date</th>
                <th>Expense Name</th>
                <th>Amount (₹)</th>
                <th>Pay Type</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length > 0 ? expenses.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}</td>
                  <td>{formatDateLabel(item.Date)}</td>
                  <td>{item.Expense_Name}</td>
                  <td>{item.Amount}</td>
                  <td>{item.Pay_Type}</td>
                </tr>
              )) : (
                <tr><td colSpan="5">No data found</td></tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <th></th>
                <th></th>
                <th>Total</th>
                <th id="pay_out"></th>
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      
    </>
     </HospitalLayout>
  );
}

export default ExpenseTable;
