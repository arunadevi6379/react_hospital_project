import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import HospitalLayout from './HospitalLayout'; 
import $ from "jquery";
import 'datatables.net-dt/css/dataTables.dataTables.css';
import DataTable from "datatables.net-dt"; 
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

 


const StaffDetails = () => {
  const [staffList, setStaffList] = useState([]);
  const [totals, setTotals] = useState({ salary: 0, paid: 0, balance: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    fetchStaff();
  }, []);

 const fetchStaff = async () => {
  try {
    const response = await axios.get("http://localhost:8000/api/staff-list");
    const data = response.data;

    let totalSalary = 0;
    let totalPaid = 0;
    let totalBalance = 0;

    data.forEach((staff) => {
      totalSalary += parseFloat(staff.salary || 0);
      totalPaid += parseFloat(staff.paidAmount || 0);
      totalBalance += parseFloat(staff.balance || 0);
    });

    setStaffList(data);
    setTotals({ salary: totalSalary, paid: totalPaid, balance: totalBalance });

    if ($.fn.dataTable.isDataTable("#staffTable")) {
      $("#staffTable").DataTable().destroy();
    }

    setTimeout(() => {
      $("#staffTable").DataTable();
    }, 100);
  } catch (error) {
    console.error("Error fetching staff:", error);
  }
  const handleResign = async (employeeName) => {
  try {
    await axios.post("http://localhost:8000/api/staff", {
      Employee: employeeName,
      resigned_at: new Date().toISOString().slice(0, 10), // e.g., "2025-08-07"
    });
    alert("Staff resigned and removed.");
    fetchStaff(); // refresh active staff list
  } catch (err) {
    alert("Error: " + err.response.data.message);
  }
};

};


  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({ html: "#staffTable" });
    const filename = `staff_${new Date().toISOString().replace(/[-:.]/g, "")}.pdf`;
    doc.save(filename);
  };

  const downloadExcel = () => {
    const table = document.getElementById("staffTable");
    const wb = XLSX.utils.table_to_book(table, { sheet: "Sheet1" });
    const filename = `staff_${new Date().toISOString().replace(/[-:.]/g, "")}.xlsx`;
    XLSX.writeFile(wb, filename);
  };

  return (
     <HospitalLayout>
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Staff Details</li>
        </ol>
      </nav>

      <h2 className="text-center bg-primary text-white p-3 rounded">Staff Details</h2>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <button onClick={() => navigate("/add-staff")} className="btn btn-primary">+ Add New</button>
        <button onClick={() => navigate("/resignation-staff")} className="btn btn-danger">Resignation Staff</button>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <button onClick={downloadPDF} className="btn btn-danger me-2">Download PDF</button>
        <button onClick={downloadExcel} className="btn btn-success">Download Excel</button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center table-hover" id="staffTable">
          <thead style={{ background: "green", color: "#fff" }}>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Paid</th>
              <th>Balance</th>
              <th>Profile</th>
            </tr>
          </thead>
          <tbody>
           {staffList.map((staff, index) => (
  <tr key={staff.id}>
    <td>{index + 1}</td>
    <td>{staff.Employee}</td>
    <td>{staff.Designation}</td>
    <td>{parseFloat(staff.salary || 0).toFixed(2)}</td>
    <td>{parseFloat(staff.paidAmount || 0).toFixed(2)}</td>
    <td>{parseFloat(staff.balance || 0).toFixed(2)}</td>
    <td>
     <i
  className="fas fa-user-circle"
  title="View Profile"
  style={{ fontSize: 24, cursor: "pointer" }}
  onClick={() => navigate(`/staff_profile/${staff.id}`)}
></i>

    </td>
  </tr>
))}

          </tbody>
         <tfoot>
  <tr>
    <td colSpan="3"><b>Total</b></td>
    <td><b>Rs.{totals.salary.toFixed(2)}</b></td>
    <td><b>Rs.{totals.paid.toFixed(2)}</b></td>
    <td><b>Rs.{totals.balance.toFixed(2)}</b></td>
  </tr>
</tfoot>


        </table>
      </div>
    </div>
     </HospitalLayout>
  );
};

export default StaffDetails;