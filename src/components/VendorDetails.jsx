import React, { useEffect, useState } from 'react';
import axios from 'axios';
import HospitalLayout from './HospitalLayout'; 

const VendorDetails = () => {
  const [vendors, setVendors] = useState([]);
  const [totals, setTotals] = useState({ bill: 0, paid: 0, balance: 0 });

  useEffect(() => {
    axios.get('http://localhost:8000/api/vendor-details')
      .then(res => {
        const data = res.data || [];
       let bill = 0, paid = 0, balance = 0;

data.forEach(v => {
  const b = parseFloat(v.bill_amount || 0);
  const p = parseFloat(v.paid || 0);
  const r = parseFloat(v.balance || (b - p));
  bill += b;
  paid += p;
  balance += r;
});


        setVendors(data);
        setTotals({ bill, paid, balance });
      })
      .catch(err => console.error(err));
  }, []);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '';
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return d.toISOString().split('T')[0];
  };

  return (
    <HospitalLayout>
      <div className="container mt-5">
        <h3 className="text-center text-white bg-primary p-2 rounded">Vendor Details</h3>
        <div className="text-end my-3">
          <a href="/vendor_add_form" className="btn btn-success">
            <i className="fas fa-plus-square me-2"></i>Add Vendor
          </a>
        </div>

        <table className="table table-striped table-bordered text-center">
          <thead className="table-success">
            <tr>
              <th>S.No</th>
              <th>Order Date</th>
              <th>Vendor Name</th>
              <th>Delivery Date</th>
              <th>Bill Amount</th>
              <th>Paid</th>
              <th>Balance</th>
              <th>View</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
        
  {vendors.map((v, idx) => {
    const bill = parseFloat(v.bill_amount || 0);
    const paid = parseFloat(v.paid || 0);
    const balance = parseFloat(v.balance || (bill - paid));

    return (
      <tr key={v.bill_no || idx}>
        <td>{idx + 1}</td>
        <td>{formatDate(v.order_date)}</td>
        <td>{v.vendor_name}</td>
        <td>{formatDate(v.delivery_date)}</td>
        <td>{bill.toFixed(2)}</td>
        <td>{paid.toFixed(2)}</td>
        <td>{balance.toFixed(2)}</td>
        <td>
          <a href={`/vendor_profile/${v.bill_no}`} className="text-primary">
            <i className="fas fa-eye"></i>
          </a>
        </td>
        <td>
          <a href={`/vendor_payment/${v.bill_no}`} className="text-danger">
            <i className="fas fa-wallet"></i>
          </a>
        </td>
      </tr>
    );
  })}


          </tbody>
          <tfoot className="table-secondary">
            <tr>
              <th colSpan="4">Total</th>
              <th>Rs. {totals.bill.toFixed(2)}</th>
              <th>Rs. {totals.paid.toFixed(2)}</th>
              <th>Rs. {totals.balance.toFixed(2)}</th>
              <th colSpan="2"></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </HospitalLayout>
  );
};

export default VendorDetails;
