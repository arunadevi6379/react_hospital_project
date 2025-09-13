import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import HospitalLayout from './HospitalLayout'; 

const ConsultatorPayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [consultation, setConsultation] = useState(null);
  const [paymentMode, setPaymentMode] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10)); // default today

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:8000/api/consultations/${id}`)
        .then((res) => setConsultation(res.data))
        .catch((err) => console.error("Error fetching consultation:", err));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:8000/api/consultant-payments', {
      consultant_code: consultation?.Consultation_No,
      consultant_name: consultation?.Patient_Name,
      payment_date: date,
      payment_mode: paymentMode,
      amount: amount,
    })
    .then(() => {
      alert('Payment saved successfully!');
      navigate('/consultation_details', { state: { paymentSuccess: true } });

    })
    .catch((err) => {
      console.error('Error saving payment:', err);
      alert('Failed to save payment');
    });
  };

  if (!consultation) return <p>Loading consultation details...</p>;

  return (
    <HospitalLayout>
      <div className="container mt-5">
        <h2>Consultator Payment Voucher</h2>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          <form onSubmit={handleSubmit} style={{ flex: 1, maxWidth: '500px' }}>
            <div className="mb-3">
              <label>Consultator Code:</label>
              <input type="text" value={consultation.Consultation_No} readOnly className="form-control" />
            </div>

            <div className="mb-3">
              <label>Name:</label>
              <input type="text" value={consultation.Patient_Name} readOnly className="form-control" />
            </div>

            <div className="mb-3">
              <label>Date:</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="form-control" />
            </div>

            <div className="mb-3">
              <label>Payment Mode:</label>
              <select
                className="form-control"
                value={paymentMode}
                onChange={e => setPaymentMode(e.target.value)}
                required
              >
                <option value="">SELECT</option>
                <option value="axis">AXIS Bank</option>
                <option value="city_union">City Union</option>
                <option value="cash">Cash</option>
                <option value="icici">ICICI Bank</option>
                <option value="karur_vysya_bank">Karur Vysya Bank</option>
                <option value="equitas_small_finance">Equitas Small Finance</option>
                <option value="md">MD</option>
                <option value="indian">Indian Bank</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Actual Amount (₹):</label>
              <input
                type="number"
                value={consultation.Consultation_Fee}
                readOnly
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label>Amount (₹):</label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter Amount"
                required
                className="form-control"
                min="0"
                max={consultation.Consultation_Fee}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>

          <div style={{ flex: 1, maxWidth: '400px' }}>
            <div className="card" style={{ width: '100%' }}>
              <div className="card-body">
                <h5 className="card-title">Name: {consultation.Patient_Name}</h5>
                <p className="card-text">Admission No: {consultation.Admission_No || consultation.Consultation_No}</p>
                <p className="card-text">Diagnosis: {consultation.Diagnosis}</p>
                <p className="card-text">Preferred Admission Date: {consultation.Preferred_Admission_Date}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default ConsultatorPayment;
