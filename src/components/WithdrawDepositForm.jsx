import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout';

const WithdrawDepositForm = () => {
  const [formData, setFormData] = useState({
    Date: new Date().toISOString().split('T')[0],
    from_acc: '',
    to_acc: '',
    Amount: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API_URL = 'http://localhost:8000/api/withdraw-deposit'; // Laravel API endpoint

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Submitted successfully!');
        setFormData({
          Date: new Date().toISOString().split('T')[0],
          from_acc: '',
          to_acc: '',
          Amount: '',
        });
      } else {
        setMessage(data.message || 'Submission failed.');
      }
    } catch (error) {
      console.error(error);
      setMessage('An error occurred while submitting.');
    } finally {
      setLoading(false);
    }
  };

  const bankOptions = [
    'City_Union',
    'axis',
    'cash',
    'icici',
    'Karanataka_Bank',
    'Equitas_small_finance',
    'md',
    'indian',
  ];

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <a href="/withdraw-deposit" className="btn btn-primary mb-3">
          Back
        </a>
        <h2 className="alert alert-info text-center text-success">
          Withdraw/Deposit Form
        </h2>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="Date" className="form-label">
              Date
            </label>
            <input
              type="date"
              className="form-control"
              id="Date"
              name="Date"
              value={formData.Date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="from_acc" className="form-label">
              From:
            </label>
            <select
              className="form-control"
              id="from_acc"
              name="from_acc"
              value={formData.from_acc}
              onChange={handleChange}
              required
            >
              <option value="">SELECT</option>
              {bankOptions.map((bank) => (
                <option key={bank} value={bank}>
                  {bank.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="to_acc" className="form-label">
              To:
            </label>
            <select
              className="form-control"
              id="to_acc"
              name="to_acc"
              value={formData.to_acc}
              onChange={handleChange}
              required
            >
              <option value="">SELECT</option>
              {bankOptions.map((bank) => (
                <option key={bank} value={bank}>
                  {bank.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="Amount" className="form-label">
              Amount
            </label>
            <input
              type="number"
              className="form-control"
              id="Amount"
              name="Amount"
              value={formData.Amount}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </HospitalLayout>
  );
};

export default WithdrawDepositForm;
