import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from 'jquery';
import 'datatables.net';
import { useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout'; 

const MachineBillTable = () => {
  const [vendors, setVendors] = useState([]);
  const [totals, setTotals] = useState({ actual: 0, paid: 0, balance: 0 });
  const navigate = useNavigate();

  // Fetch vendor data from Laravel API
  useEffect(() => {
    axios.get('http://localhost:8000/api/vendor-details') // Replace with your API URL
      .then(response => setVendors(response.data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  // Initialize DataTable
  useEffect(() => {
    if (vendors.length > 0) {
      const table = $('#vendorTable').DataTable({
        destroy: true,
        paging: true,
        searching: true,
        ordering: true,
        info: true,
        lengthMenu: [10, 25, 50, 100],
        order: [[3, 'desc']],
        rowCallback: function (row, data, index) {
          const pageInfo = this.api().page.info();
          const serialNo = pageInfo.start + index + 1;
          $('td:eq(0)', row).html(serialNo);
        }
      });
      return () => table.destroy();
    }
  }, [vendors]);

  // Calculate totals dynamically
  useEffect(() => {
    let actual = 0, paid = 0, balance = 0;
    vendors.forEach(v => {
      actual += parseFloat(v.bill_amount || 0);
      paid += parseFloat(v.paid_amount || 0);
      balance += parseFloat(v.balance || 0);
    });
    setTotals({ actual, paid, balance });
  }, [vendors]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const d = date.toISOString().split('T')[0];
    const t = today.toISOString().split('T')[0];
    const y = yesterday.toISOString().split('T')[0];

    if (d === t) return 'Today';
    if (d === y) return 'Yesterday';
    return d;
  };

  return (
    <HospitalLayout>
      <div className="container mt-5">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="#">Home</a></li>
            <li className="breadcrumb-item active" aria-current="page">Machine Bill & Plywood Bill</li>
          </ol>
        </nav>

        <h1 className="text-center bg-primary text-white mb-4 py-2">Machine Bill & Plywood Bill</h1>

        <div className="table-responsive">
          <table className="table table-bordered text-center" id="vendorTable">
            <thead style={{ background: 'green', color: '#fff' }}>
              <tr>
                <th>#</th>
                <th>Vendor Name</th>
                <th>Bill No</th>
                <th>Order Date</th>
                <th>Delivery Date</th>
                <th>Items</th>
                <th>Bill Amount</th>
                <th>Paid Amount</th>
                <th>Balance</th>
                {/* <th>View</th>
                <th>Pay</th> */}
              </tr>
            </thead>
            <tbody>
              {vendors.map((v, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{v.vendor_name}</td>
                  <td>{v.bill_no}</td>
                  <td>{formatDate(v.order_date)}</td>
                  <td>{formatDate(v.delivery_date)}</td>
                  <td>
                    {v.items.map((item, i) => (
                      <div key={i}>
                        {item.machine} - Qty: {item.quantity}, Rs.{item.price}
                      </div>
                    ))}
                  </td>
                  <td>Rs.{parseFloat(v.bill_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td>Rs.{parseFloat(v.paid_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td>Rs.{parseFloat(v.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  {/* <td>
                    <button className="btn btn-link text-primary" 
                      onClick={() => navigate(`/vendor/${v.bill_no}`)}>
                      <i className="fas fa-eye"></i>
                    </button>
                  </td>
                  <td>
                    <button className="btn btn-link text-danger"
                      onClick={() => navigate(`/vendor/payment/${v.bill_no}`)}>
                      <i className="fas fa-wallet"></i>
                    </button>
                  </td> */}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="6">Total</th>
                <th>Rs.{totals.actual.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
                <th>Rs.{totals.paid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
                <th>Rs.{totals.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
                <th colSpan="2"></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default MachineBillTable;
