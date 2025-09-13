import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function VendorPayment() {
  const { bill_no } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Bill_No: '',
    Name: '',
    Date: '',
    Department: '',
    Payment_Mode: '',
    actualamount: 0,
    paidamount: 0,
    Amount: ''
  });

 useEffect(() => {
  axios.get(`http://localhost:8000/api/vendor-payment/${bill_no}`)
    .then(res => {
      if (res.data.success) {
        setFormData(prev => ({
          ...prev,
          Bill_No: bill_no,
          Name: res.data.vendor?.Vendor_Name || '',
          actualamount: res.data.vendor?.Bill_Amount || 0, // use calculated amount
          paidamount: res.data.totalPaid || 0,
          balance: res.data.balance || 0,
          Date: new Date().toISOString().split('T')[0]
        }));
      }
    })
    .catch(err => console.error(err));
}, [bill_no]);


  const balance = (formData.actualamount - formData.paidamount).toFixed(2);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = () => {
  const payload = {
    Bill_No: formData.Bill_No,
    Name: formData.Name,
    Date: formData.Date,
    Department: formData.Department,
    Payment_Mode: formData.Payment_Mode,
    Amount: formData.Amount
  };

  axios.post('http://localhost:8000/api/vendor-payment', payload)
    .then(res => {
      if (res.data.success) {
        alert('Payment Recorded Successfully!');
        navigate('/vendor_details');
      }
    })
    .catch(err => {
      console.error(err.response?.data || err.message);
      alert('Error: ' + (err.response?.data?.message || err.message));
    });
};



  return (
    <div className="container mt-3">
      <h2>Vendor Payment</h2>
      <div className="row">
        <div className="col-md-3">
          <label>Bill No</label>
          <input type="text" className="form-control" name="Bill_No" value={formData.Bill_No} readOnly />
        </div>
        <div className="col-md-3">
          <label>Vendor Name</label>
          <input type="text" className="form-control" name="Name" value={formData.Name} onChange={handleChange} />
        </div>
        <div className="col-md-3">
          <label>Payment Date</label>
          <input type="date" className="form-control" name="Date" value={formData.Date} onChange={handleChange} />
        </div>
        <div className="col-md-3">
          <label>Department</label>
          <input type="text" className="form-control" name="Department" value={formData.Department} onChange={handleChange} />
        </div>
        <div className="col-md-3">
          <label>Payment Mode</label>
          <select className="form-control" name="Payment_Mode" value={formData.Payment_Mode} onChange={handleChange}>
            <option value="">Select</option>
            <option value="City_Union">City Union</option>
            <option value="axis">AXIS Bank</option>
            <option value="cash">Cash</option>
            <option value="icici">ICICI Bank</option>
            <option value="Karnataka_Bank">Karnataka Bank</option>
            <option value="Equitas_small_finance">Equitas Small Finance</option>
            <option value="md">MD</option>
            <option value="indian">Indian Bank</option>
          </select>
        </div>
        <div className="col-md-3">
          <label>Payable Amount</label>
          <input type="text" className="form-control" value={formData.actualamount} readOnly />
        </div>
        <div className="col-md-3">
          <label>Paid Amount</label>
          <input type="text" className="form-control" value={formData.paidamount} readOnly />
        </div>
        <div className="col-md-3">
          <label>Balance</label>
          <input type="text" className="form-control" value={balance} readOnly />
        </div>
        <div className="col-md-3">
          <label>Amount</label>
          <input type="text" className="form-control" name="Amount" value={formData.Amount} onChange={handleChange} />
        </div>
      </div>
      <button className="btn btn-primary mt-3" onClick={handleSubmit}>Submit</button>
    </div>
  );
}
