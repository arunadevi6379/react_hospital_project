import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import HospitalLayout from './HospitalLayout';

export default function ChequeFormUpdate() {
  const { chequeId } = useParams(); // get ID from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Sign_Date: '',
    Cheque_No: '',
    Cheque_Date: '',
    Amount: '',
    Status: '',
    Particular: '',
  });

  useEffect(() => {
    if (!chequeId) return;

    fetch(`http://localhost:8000/api/cheques/${chequeId}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch cheque');
        return res.json();
      })
      .then(data => {
        setFormData({
          Sign_Date: data.sign_date || '',
          Cheque_No: data.cheque_no || '',
          Cheque_Date: data.cheque_date || '',
          Amount: data.amount || '',
          Status: data.status || '',
          Particular: data.particular || '',
        });
      })
      .catch(err => {
        alert('Error fetching cheque details');
        console.error(err);
      });
  }, [chequeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:8000/api/cheques/${chequeId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sign_date: formData.Sign_Date,
        cheque_no: formData.Cheque_No,
        cheque_date: formData.Cheque_Date,
        amount: formData.Amount,
        status: formData.Status,
        particular: formData.Particular,
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to update cheque');
        return res.json();
      })
      .then(() => {
        alert('Cheque updated successfully');
        navigate('/cheque_details'); // Redirect back to list page after update
      })
      .catch(err => {
        alert('Update failed');
        console.error(err);
      });
  };

  return (
    <HospitalLayout>
      <div className="container my-5">
        <h3 className="mb-4">Edit Cheque</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="Sign_Date">Sign Date</label>
            <input
              type="date"
              id="Sign_Date"
              name="Sign_Date"
              value={formData.Sign_Date}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="Cheque_No">Cheque No</label>
            <input
              type="text"
              id="Cheque_No"
              name="Cheque_No"
              value={formData.Cheque_No}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="Cheque_Date">Cheque Date</label>
            <input
              type="date"
              id="Cheque_Date"
              name="Cheque_Date"
              value={formData.Cheque_Date}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="Amount">Amount</label>
            <input
              type="number"
              id="Amount"
              name="Amount"
              value={formData.Amount}
              onChange={handleChange}
              className="form-control"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="mb-3">
            <label>Status</label><br />
            <div className="form-check form-check-inline">
              <input
                type="radio"
                id="status_cleared"
                name="Status"
                value="cleared"
                checked={formData.Status === 'cleared'}
                onChange={handleChange}
                className="form-check-input"
              />
              <label htmlFor="status_cleared" className="form-check-label">Cleared</label>
            </div>
            <div className="form-check form-check-inline">
              <input
                type="radio"
                id="status_uncleared"
                name="Status"
                value="uncleared"
                checked={formData.Status === 'uncleared'}
                onChange={handleChange}
                className="form-check-input"
              />
              <label htmlFor="status_uncleared" className="form-check-label">Uncleared</label>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="Particular">Particular</label>
            <textarea
              id="Particular"
              name="Particular"
              rows="3"
              className="form-control"
              value={formData.Particular}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">Update Cheque</button>
        </form>
      </div>
    </HospitalLayout>
  );
}
