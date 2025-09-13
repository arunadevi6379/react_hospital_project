import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import "datatables.net";
import "bootstrap/dist/css/bootstrap.min.css";

const PatientPayments = () => {
  const [payments, setPayments] = useState([]);
  const [totalPaid, setTotalPaid] = useState(0);

  // Fetch all payments from API
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/current_paid_details")
      .then((res) => {
        setPayments(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Initialize DataTable
  useEffect(() => {
    if (payments.length > 0) {
      const table = $("#paymentTable").DataTable({
        destroy: true,
        paging: true,
        searching: false,
        ordering: false,
        info: false,
        lengthChange: true,
        pageLength: 10,
      });
      return () => table.destroy();
    }
  }, [payments]);

  // Calculate total paid
  useEffect(() => {
    const total = payments.reduce(
      (sum, p) =>
        sum + Number(p.Monthly_Fee_Paid || 0) + Number(p.Machine_Paid || 0),
      0
    );
    setTotalPaid(total);
  }, [payments]);

  return (
    <div className="container mt-4">
      <h4 className="alert bg-primary text-white text-center">
        {new Date().toLocaleString("default", { month: "long" })} PAID DETAILS
      </h4>

      <div className="row mb-4">
        <div className="col-md-3 mb-2">
          <div className="card bg-success text-white text-center">
            <div className="card-body p-2">
              <div>Total Paid</div>
              <h5>₹{totalPaid.toLocaleString("en-IN")}</h5>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center" id="paymentTable">
          <thead style={{ background: "#3A7D44", color: "#fff" }}>
            <tr>
              <th>S.No</th>
              <th>ID.No</th>
              <th>Name</th>
              <th>Category</th>
              <th>Paid Amount</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, index) => {
              let rows = [];
              let rowNumber = 1;

              if (p.Monthly_Fee_Paid > 0) {
                rows.push(
                  <tr key={`${p.Patient_Code}-monthly`}>
                    <td>{rowNumber++}</td>
                    <td>{p.Patient_Code}</td>
                    <td>{p.Name}</td>
                    <td>Monthly Fee</td>
                    <td>{p.Monthly_Fee_Paid}</td>
                  </tr>
                );
              }

              if (p.Machine_Paid > 0) {
                rows.push(
                  <tr key={`${p.Patient_Code}-machine`}>
                    <td>{rowNumber++}</td>
                    <td>{p.Patient_Code}</td>
                    <td>{p.Name}</td>
                    <td>Machine</td>
                    <td>{p.Machine_Paid}</td>
                  </tr>
                );
              }

              return rows;
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientPayments;
