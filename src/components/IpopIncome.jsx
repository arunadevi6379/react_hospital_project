import React, { useEffect, useState } from "react";
import axios from "axios";
import HospitalLayout from './HospitalLayout';

const IncomeReport = () => {
  const [inpatient, setInpatient] = useState([]);
  const [outpatient, setOutpatient] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8000/api/income").then((res) => {
      setInpatient(res.data.inpatient);
      setOutpatient(res.data.outpatient);
    });
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return dateStr.split("T")[0];
  };

  const getNumeric = (value) => parseFloat(value) || 0;

  const calculateTotals = (data) => {
    const actual = data.reduce((acc, p) => acc + getNumeric(p.Actual_Fees), 0);
    const paid = data.reduce((acc, p) => acc + getNumeric(p.Amount), 0);
    const balance = actual - paid;
    return { actual, paid, balance };
  };

  const filterRows = (rows) =>
    rows.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );

  const renderRows = (data) =>
    filterRows(data).map((item, i) => (
      <tr key={i}>
        <td>{i + 1}</td>
        <td>{item.Patient_Code}</td>
        <td>{item.Name}</td>
        <td>{formatDate(item.Date)}</td>
        <td>{Math.round(item.Actual_Fees)}</td>
        <td>{Math.round(item.Amount)}</td>
        <td>{Math.round(item.Actual_Fees - item.Amount)}</td>
        <td>{item.Payment_Desc}</td>
      </tr>
    ));

  const inpatientTotals = calculateTotals(inpatient);
  const outpatientTotals = calculateTotals(outpatient);

  return (
    <HospitalLayout>
      <div className="container mt-3">
        <a href="/expense" className="btn btn-primary">Back</a>
        <br /><br />
        <ul className="nav nav-pills mb-3">
          <li className="nav-item">
            <button className="nav-link active" data-bs-toggle="pill" data-bs-target="#inpatient">INPATIENT</button>
          </li>
          <li className="nav-item">
            <button className="nav-link" data-bs-toggle="pill" data-bs-target="#outpatient">OUTPATIENT</button>
          </li>
        </ul>

        <h4 className="alert bg-primary text-center text-white">INPATIENT AND OUTPATIENT INCOME</h4>

        <div className="row mb-4">
          <div className="col-md-4 col-12 mb-2 mb-md-0">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="tab-content">
          {/* INPATIENT */}
          <div className="tab-pane fade show active" id="inpatient">
            <p><b>NO OF PATIENTS:</b> <span>{inpatient.length}</span></p>
            <p><b>TOTAL INCOME:</b> <span>{inpatientTotals.paid}</span></p>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="text-white" style={{ background: "#3A7D44" }}>
                  <tr>
                    <th>S.No</th>
                    <th>ID.No</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Actual Fees</th>
                    <th>Paid Amount</th>
                    <th>Balance</th>
                    <th>Payment Type</th>
                  </tr>
                </thead>
                <tbody>{renderRows(inpatient)}</tbody>
                <tfoot>
                  <tr>
                    <th></th><th></th><th>Total</th><th></th>
                    <th>{Math.round(inpatientTotals.actual)}</th>
                    <th>{Math.round(inpatientTotals.paid)}</th>
                    <th>{Math.round(inpatientTotals.balance)}</th>
                    <th></th>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* OUTPATIENT */}
          <div className="tab-pane fade" id="outpatient">
            <p><b>NO OF PATIENTS:</b> <span>{outpatient.length}</span></p>
            <p><b>TOTAL INCOME:</b> <span>{outpatientTotals.paid}</span></p>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="text-white" style={{ background: "#3A7D44" }}>
                  <tr>
                    <th>S.No</th>
                    <th>ID.No</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Actual Fees</th>
                    <th>Paid Amount</th>
                    <th>Balance</th>
                    <th>Payment Type</th>
                  </tr>
                </thead>
                <tbody>{renderRows(outpatient)}</tbody>
                <tfoot>
                  <tr>
                    <th></th><th></th><th>Total</th><th></th>
                    <th>{Math.round(outpatientTotals.actual)}</th>
                    <th>{Math.round(outpatientTotals.paid)}</th>
                    <th>{Math.round(outpatientTotals.balance)}</th>
                    <th></th>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

        </div>
      </div>
    </HospitalLayout>
  );
};

export default IncomeReport;
