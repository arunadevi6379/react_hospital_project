import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import HospitalLayout from './HospitalLayout'; 
function ExpenseOverview() {
  const [data, setData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('salary');

  useEffect(() => {
    fetch('http://localhost:8000/api/expenses/overview')
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  useEffect(() => {
    $('.table').DataTable();
  }, [data, activeTab]);

  const filterTable = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const formatDate = (dateStr) => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const date = new Date(dateStr).toISOString().split('T')[0];
    if (date === today) return 'Today';
    if (date === yesterday) return 'Yesterday';
    return date;
  };

  const renderTable = (category, items) => (
    <div className="tab-pane fade show active" id={`pills-${category}`} role="tabpanel">
      <p><b>TOTAL AMOUNT:</b> <span>{data[`${category}_total`]}</span></p>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead style={{ backgroundColor: 'green', color: '#fff' }}>
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Name</th>
              <th>Narrator</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items
              .filter(item => Object.values(item).some(val => val?.toString().toLowerCase().includes(searchTerm)))
              .map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{formatDate(item.Date)}</td>
                  <td>{item.Expense_Name || item.Name}</td>
                  <td>{item.Narrator || item.Department}</td>
                  <td>{item.Amount}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const categories = ['salary', 'machine', 'vendor', 'office', 'advance', 'other', 'admin'];

  return (
     <HospitalLayout>
    <div className="container mt-3">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Expense Overview</li>
        </ol>
      </nav>
      <h4 className="alert bg-primary text-center text-white">Expense Overview</h4>
      <a href="expense" className="btn btn-primary mb-3">Back</a>
      <input type="text" className="form-control mb-3" placeholder="Search by name..." onChange={filterTable} />

      <ul className="nav nav-pills mb-3" role="tablist">
        {categories.map(cat => (
          <li className="nav-item" key={cat}>
            <button
              className={`nav-link ${cat === activeTab ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat.replace(/(^.|_.)/g, x => x.toUpperCase())}
            </button>
          </li>
        ))}
      </ul>

      <div className="tab-content">
        {renderTable(activeTab, data[`${activeTab}_full`] || [])}
      </div>
    </div>
     </HospitalLayout>
  );
}

export default ExpenseOverview;