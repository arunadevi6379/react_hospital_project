import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout'; 
export default function ChequeForm() {
  const [formData, setFormData] = useState({
    Sign_Date: new Date().toISOString().split('T')[0],
    Cheque_No: '',
    Cheque_Date: new Date().toISOString().split('T')[0],
    bank: '',
    Amount: '',
    Status: '',
    Particular: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFormData({
      Sign_Date: new Date().toISOString().split('T')[0],
      Cheque_No: '',
      Cheque_Date: new Date().toISOString().split('T')[0],
      bank: '',
      Amount: '',
      Status: '',
      Particular: ''
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
   const response = await fetch('http://localhost:8000/api/cheques', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',   // <-- Add this
  },
  body: JSON.stringify(formData),
});

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to submit');
    }

    const data = await response.json();
    alert('Cheque submitted successfully!');
    console.log(data);
    handleReset();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
};


  return (
    <HospitalLayout>
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a href="#">Home</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Cheque Form
          </li>
        </ol>
      </nav>

      <h4 className="bg-primary text-white text-center p-2 mb-4">Cheque Form</h4>

      <form onSubmit={handleSubmit} className="border p-4 rounded bg-light">
        <div className="mb-3">
          <label className="form-label">Sign Date</label>
          <input
            type="date"
            name="Sign_Date"
            className="form-control"
            value={formData.Sign_Date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cheque No</label>
          <input
            type="text"
            name="Cheque_No"
            className="form-control"
            value={formData.Cheque_No}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cheque Date</label>
          <input
            type="date"
            name="Cheque_Date"
            className="form-control"
            value={formData.Cheque_Date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Bank Name</label>
          <select
            name="bank"
            className="form-control"
            value={formData.bank}
            onChange={handleChange}
            required
          >
            <option value="">SELECT</option>
            <option value="City_Union">City Union</option>
            <option value="axis">AXIS Bank</option>
            <option value="cash">Cash</option>
            <option value="icici">ICICI Bank</option>
            <option value="karur vysya bank">Karur Vysya Bank</option>
            <option value="Equitas_small_finance">Equitas Small Finance</option>
            <option value="md">MD</option>
            <option value="indian">Indian Bank</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            type="number"
            name="Amount"
            className="form-control"
            value={formData.Amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            name="Status"
            className="form-control"
            value={formData.Status}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="1">Pending</option>
            <option value="2">Cleared</option>
            <option value="3">Cancelled</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Particular</label>
          <textarea
            name="Particular"
            className="form-control"
            rows="3"
            value={formData.Particular}
            onChange={handleChange}
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary me-2">Submit</button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>Reset</button>
        </div>
      </form>
    </div>
    </HospitalLayout>
  );
}
