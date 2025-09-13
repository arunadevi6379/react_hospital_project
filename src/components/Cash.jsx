import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
//import "datatables.net-dt/css/jquery.dataTables.css";
import "datatables.net";

const CashStatement = () => {
  const [records, setRecords] = useState([]);
  useEffect(() => {
  axios
    .get("http://localhost:8000/api/cash-statement")
    .then((res) => {
      const merged = [];

      // Patient Payments (Income)
      res.data.patient_cash.forEach((r) =>
        merged.push({ ...r, type: r.payment_desc, inAmount: r.amount, outAmount: null })
      );

      // Consultant Payments (Income)
      res.data.consultant_cash.forEach((r) =>
        merged.push({ ...r, type: r.name, inAmount: r.amount, outAmount: null })
      );

      // Expenses (Outcome)
      res.data.expense_cash.forEach((r) =>
        merged.push({ ...r, type: r.narrator, inAmount: null, outAmount: r.amount })
      );

      // Vendor Payments (Outcome)
      res.data.vendor_cash.forEach((r) =>
        merged.push({ ...r, type: r.payment_mode, inAmount: null, outAmount: r.amount })
      );

      // Deposit
      res.data.deposit_cash.forEach((r) =>
        merged.push({ ...r, type: `Deposit From ${r.from_acc}`, inAmount: r.amount, outAmount: null })
      );

      // Withdraw
      res.data.withdraw_cash.forEach((r) =>
        merged.push({ ...r, type: `Withdraw To ${r.to_acc}`, inAmount: null, outAmount: r.amount })
      );

      // Fitting Machine (Income)
      res.data.fitting_cash.forEach((r) =>
        merged.push({ ...r, type: r.remarks, inAmount: r.amount, outAmount: null })
      );

      setRecords(merged);
    })
    .catch((err) => console.error(err));
}, []);

  useEffect(() => {
    if (records.length > 0) {
      const table = $("#expenseTable").DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [10, 25, 50, 100],
        order: [[1, "desc"]],
        rowCallback: function (row, data, index) {
          const pageInfo = this.api().page.info();
          $("td:eq(0)", row).html(pageInfo.start + index + 1);
        },
      });

      return () => table.destroy();
    }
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

  const totalIn = records.reduce((sum, r) => sum + (parseFloat(r.inAmount) || 0), 0);
  const totalOut = records.reduce((sum, r) => sum + (parseFloat(r.outAmount) || 0), 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">Cash Records</h2>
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
            {records.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{formatDate(r.date)}</td>
                <td>{r.inAmount?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                <td>{r.outAmount?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                <td>{r.type}</td>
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

export default CashStatement;
