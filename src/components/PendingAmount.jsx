import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import "datatables.net";
import "bootstrap/dist/css/bootstrap.min.css";

const PendingPayments = () => {
  const [rows, setRows] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/pending-details")
      .then((res) => {
        setRows(res.data.data);
        setTotalBalance(res.data.total_balance);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (rows.length > 0) {
      const table = $("#pendingTable").DataTable({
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
  }, [rows]);

  return (
    <div className="container mt-4">
      <h4 className="alert bg-primary text-white text-center">
        {new Date().toLocaleString("default", { month: "long" })} PENDING DETAILS
      </h4>

      <div className="row mb-4">
        <div className="col-md-3 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name..."
            onChange={(e) => {
              const val = e.target.value.toLowerCase();
              $("#pendingTable tbody tr").each(function () {
                $(this).toggle($(this).text().toLowerCase().indexOf(val) > -1);
              });
            }}
          />
        </div>

        <div className="col-md-3 mb-2">
          <div className="card bg-danger text-white text-center">
            <div className="card-body p-2">
              <div>Total Balance</div>
              <h5>₹{Number(totalBalance).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h5>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center" id="pendingTable">
          <thead style={{ background: "#3A7D44", color: "#fff" }}>
            <tr>
              <th>S.No</th>
              <th>ID.No</th>
              <th>Name</th>
              <th>Payment Desc</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.Patient_Code + index}>
                <td>{index + 1}</td>
                <td>{row.Patient_Code}</td>
                <td>{row.Name}</td>
                <td>{row.Payment_Desc}</td>
                <td>{Number(row.Balance).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PendingPayments;
