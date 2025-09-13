import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function formatDateLabel(dateStr) {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toISOString().split('T')[0];
}

function Table({ title, data, columns, totalKey }) {
  const [search, setSearch] = useState('');
  const filteredData = data.filter(row =>
    row.Name.toLowerCase().includes(search.toLowerCase())
  );

  const totalAmount = filteredData.reduce(
    (sum, row) => sum + parseFloat(row[totalKey] || 0),
    0
  );

  return (
    <div>
      <h4 className="alert alert-success text-center">{title}</h4>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <p><b>NO OF PATIENTS:</b> {filteredData.length}</p>
      <p><b>TOTAL AMOUNT:</b> ₹ {totalAmount.toFixed(2)}</p>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead className="table-info">
            <tr>
              <th>S.No</th>
              {columns.map(col => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                {columns.map(col => (
                  <td key={col.key}>
                    {col.key === 'Date' ? formatDateLabel(row[col.key]) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={columns.length - 1}>Total</th>
              <th>₹ {totalAmount.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default function PreviousMonthFees() {
  const [inpatientData, setInpatientData] = useState([]);
  const [outpatientData, setOutpatientData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/previous-month-payments')
      .then(res => res.json())
      .then(data => {
        setInpatientData(data.inpatient || []);
        setOutpatientData(data.outpatient || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const inpatientColumns = [
    { key: 'Patient_Code', label: 'ID.No' },
    { key: 'Name', label: 'Name' },
    { key: 'Date', label: 'Date' },
    { key: 'Amount', label: 'Amount' },
    { key: 'Payment_Desc', label: 'Payment Type' },
  ];

  const outpatientColumns = [
    { key: 'Patient_Code', label: 'ID.No' },
    { key: 'Name', label: 'Name' },
    { key: 'Date', label: 'Date' },
    { key: 'Amount', label: 'Amount' },
    { key: 'Payment_Desc', label: 'Remarks' },
  ];

  if (loading) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <a href="/expense" className="btn btn-primary mb-3">Back</a>
      <a href="/patient_add_form" className="btn btn-primary mb-3 ms-2">+ADD</a>

      <ul className="nav nav-tabs mb-4" id="myTab" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            className="nav-link active"
            id="inpatient-tab"
            data-bs-toggle="tab"
            data-bs-target="#inpatient"
            type="button"
            role="tab"
            aria-controls="inpatient"
            aria-selected="true"
          >
            INPATIENT
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className="nav-link"
            id="outpatient-tab"
            data-bs-toggle="tab"
            data-bs-target="#outpatient"
            type="button"
            role="tab"
            aria-controls="outpatient"
            aria-selected="false"
          >
            OUTPATIENT
          </button>
        </li>
      </ul>

      <div className="tab-content" id="myTabContent">
        <div
          className="tab-pane fade show active"
          id="inpatient"
          role="tabpanel"
          aria-labelledby="inpatient-tab"
        >
          <Table
            title="Inpatient Fees"
            data={inpatientData}
            columns={inpatientColumns}
            totalKey="Amount"
          />
        </div>

        <div
          className="tab-pane fade"
          id="outpatient"
          role="tabpanel"
          aria-labelledby="outpatient-tab"
        >
          <Table
            title="Outpatient Fees"
            data={outpatientData}
            columns={outpatientColumns}
            totalKey="Amount"
          />
        </div>
      </div>
    </div>
  );
}
