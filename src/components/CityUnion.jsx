import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import "datatables.net";

const CityUnionStatement = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
  axios.get("http://localhost:8000/api/cityunion-statement")
    .then(res => {
      const merged = [];

      // Merge patient
      res.data.patient_pay?.forEach(r => merged.push({
        date: r.date, type: 'Patient Payment', inAmount: r.amount, outAmount: null
      }));

      // Merge consultant
      res.data.consultant_pay?.forEach(r => merged.push({
        date: r.date, type: 'Consultant Payment', inAmount: null, outAmount: r.amount
      }));

      // ROOM REMOVED

      // Merge expense
      res.data.expense_pay?.forEach(r => merged.push({
        date: r.date, type: 'Expense', inAmount: null, outAmount: r.amount
      }));

      // Merge vendor
      res.data.vendor_pay?.forEach(r => merged.push({
        date: r.date, type: 'Vendor Payment', inAmount: null, outAmount: r.amount
      }));

      // Merge deposit
      res.data.deposit_pay?.forEach(r => merged.push({
        date: r.date, type: `Deposit From ${r.from_acc}`, inAmount: r.amount, outAmount: null
      }));

      // Merge withdraw
      res.data.withdraw_pay?.forEach(r => merged.push({
        date: r.date, type: `Withdraw To ${r.to_acc}`, inAmount: null, outAmount: r.amount
      }));

      // Merge fitting
      res.data.fitting_pay?.forEach(r => merged.push({
        date: r.date, type: r.remarks, inAmount: r.amount, outAmount: null
      }));

      setRecords(merged);
    })
    .catch(err => console.error(err));
}, []);


useEffect(() => {
  if (records.length > 0 && !$.fn.DataTable.isDataTable("#lele")) {
    $("#lele").DataTable({
      paging: true,
      searching: true,
      ordering: true,
      info: true,
      order: [[1, "desc"]],
      rowCallback: function(row, data, index){
        const pageInfo = this.api().page.info();
        $("td:eq(0)", row).html(pageInfo.start + index + 1);
      }
    });
  }
}, [records]);


  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(); yesterday.setDate(today.getDate()-1);
    const d = date.toISOString().split("T")[0];
    if(d === today.toISOString().split("T")[0]) return "Today";
    if(d === yesterday.toISOString().split("T")[0]) return "Yesterday";
    return d;
  };

  const totalIn = records.reduce((sum,r)=> sum + (parseFloat(r.inAmount)||0),0);
  const totalOut = records.reduce((sum,r)=> sum + (parseFloat(r.outAmount)||0),0);

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">City Union Bank Records</h2>
      <div className="table-responsive">
        <table id="lele" className="table table-bordered">
          <thead className="table-success">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>In Amount</th>
              <th>Out Amount</th>
              <th>Payment Type</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r,i)=>(
              <tr key={i}>
                <td>{i+1}</td>
                <td>{formatDate(r.date)}</td>
                <td>{r.inAmount?.toLocaleString("en-IN",{minimumFractionDigits:2})}</td>
                <td>{r.outAmount?.toLocaleString("en-IN",{minimumFractionDigits:2})}</td>
                <td>{r.type}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan="2">Total</th>
              <th>{totalIn.toLocaleString("en-IN",{minimumFractionDigits:2})}</th>
              <th>{totalOut.toLocaleString("en-IN",{minimumFractionDigits:2})}</th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

export default CityUnionStatement;
