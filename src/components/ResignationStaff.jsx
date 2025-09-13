import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import 'datatables.net-dt/css/dataTables.dataTables.css';
import "datatables.net";
import HospitalLayout from './HospitalLayout'; 
function ResignationStaff() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Fetch resignation data
    axios.get("http://localhost:8000/api/resignation-staff")
      .then(res => {
        setData(res.data);
        setTimeout(() => {
          $('#resignationTable').DataTable();
        }, 100); // wait to render table before applying DataTables
      })
      .catch(() => {
        alert("Failed to load data.");
      });
  }, []);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({ html: '#resignationTable' });
    doc.save('resignation_staff.pdf');
  };

  const downloadExcel = () => {
    const wb = XLSX.utils.table_to_book(document.getElementById("resignationTable"));
    XLSX.writeFile(wb, "resignation_staff.xlsx");
  };

  return (
     <HospitalLayout>
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb bg-light p-2 rounded">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Resignation Staff</li>
        </ol>
      </nav>

      <h2 className="text-center text-white bg-primary p-3 rounded">Staff Resignation Details</h2>

      <div className="d-flex justify-content-between my-3">
        <a href="/staff-details" className="btn btn-primary">Back</a>
        <div>
          <button className="btn btn-danger me-2" onClick={downloadPDF}>Download PDF</button>
          <button className="btn btn-success" onClick={downloadExcel}>Download Excel</button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center table-hover" id="resignationTable">
          <thead style={{ background: "green", color: "#fff" }}>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Age</th>
              <th>Qualification</th>
              <th>Sex</th>
              <th>Reference</th>
              <th>Address</th>
              <th>Resignation Date</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? data.map((res, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{res.Employee}</td>
                <td>{res.Designation}</td>
                <td>{res.Age}</td>
                <td>{res.Qualification}</td>
                <td>{res.Sex}</td>
                <td>{res.Reference}</td>
                <td>{res.Address}</td>
                <td>{res.created_at}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="9">No resignation records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
     </HospitalLayout>
  );
}

export default ResignationStaff;
