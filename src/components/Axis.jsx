import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
//import "datatables.net-dt/css/jquery.dataTables.css";
import $ from "jquery";
import "datatables.net";

const AxisBankStatement = () => {
  const [records, setRecords] = useState([]);
  const [totalIn, setTotalIn] = useState(0);
  const [totalOut, setTotalOut] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/axis-statement")
      .then((res) => {
        const {
          patient_pay,
          consultant_pay,
          expense_pay,
          vendor_pay,
          deposit_pay,
          withdraw_pay,
          fitting_pay,
        } = res.data;

        // Merge all records into a single array
        let merged = [];

        patient_pay.forEach((p) =>
          merged.push({
            date: p.date,
            inAmount: null,
            outAmount: p.amount,
            type: p.payment_desc,
          })
        );

        consultant_pay.forEach((c) =>
          merged.push({
            date: c.date,
            inAmount: c.amount,
            outAmount: null,
            type: c.name,
          })
        );

        expense_pay.forEach((e) =>
          merged.push({
            date: e.date,
            inAmount: null,
            outAmount: e.amount,
            type: e.narrator,
          })
        );

        vendor_pay.forEach((v) =>
          merged.push({
            date: v.date,
            inAmount: null,
            outAmount: v.amount,
            type: v.name,
          })
        );

        deposit_pay.forEach((d) =>
          merged.push({
            date: d.date,
            inAmount: d.amount,
            outAmount: null,
            type: `Withdraw From ${d.from_acc}`,
          })
        );

        withdraw_pay.forEach((w) =>
          merged.push({
            date: w.date,
            inAmount: null,
            outAmount: w.amount,
            type: `Deposit to ${w.to_acc}`,
          })
        );

        fitting_pay.forEach((f) =>
          merged.push({
            date: f.date,
            inAmount: f.amount,
            outAmount: null,
            type: f.remarks,
          })
        );

        // Sort by date descending
        merged.sort((a, b) => new Date(b.date) - new Date(a.date));

        setRecords(merged);
      })
      .catch((err) => console.error(err));
  }, []);

  // Initialize DataTable after records update
  useEffect(() => {
    if (records.length > 0) {
      const table = $("#bankStatementTable").DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [10, 25, 50, 100],
        order: [[1, "desc"]],
      });
      return () => table.destroy();
    }
  }, [records]);

  // Calculate totals
  useEffect(() => {
    const inSum = records.reduce((acc, cur) => acc + (parseFloat(cur.inAmount) || 0), 0);
    const outSum = records.reduce((acc, cur) => acc + (parseFloat(cur.outAmount) || 0), 0);
    setTotalIn(inSum);
    setTotalOut(outSum);
  }, [records]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const d = date.toISOString().split("T")[0];
    const t = today.toISOString().split("T")[0];
    const y = yesterday.toISOString().split("T")[0];

    if (d === t) return "Today";
    if (d === y) return "Yesterday";
    return d;
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">Axis Bank Transactions</h2>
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
            {records.map((rec, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{formatDate(rec.date)}</td>
                <td>
                  {rec.inAmount
                    ? parseFloat(rec.inAmount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })
                    : ""}
                </td>
                <td>
                  {rec.outAmount
                    ? parseFloat(rec.outAmount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })
                    : ""}
                </td>
                <td>{rec.type}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="2">Total</th>
              <th>{totalIn.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th>{totalOut.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default AxisBankStatement;
