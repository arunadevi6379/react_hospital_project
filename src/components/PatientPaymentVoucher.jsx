import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import HospitalLayout from './HospitalLayout';

const PatientPaymentVoucher = () => {
  const { id } = useParams(); // patient ID from URL
  const [patient, setPatient] = useState({});
  const [paymentDesc, setPaymentDesc] = useState('');
  const [formData, setFormData] = useState({
    Patient_Code: '',
    Name: '',
    Date: new Date().toISOString().split('T')[0],
    Payment_Mode: '',
    Actual_Amount: 0,
    Paid_Amount: 0,
    Balance: 0,
    Less_Amount: 0,
    Amount: '',
  });

  // Fetch patient details
  useEffect(() => {
    if (!id) return;

    axios.get(`http://localhost:8000/api/patient/${id}`)
      .then(res => {
        const data = res.data;
        setPatient(data);
        setFormData(prev => ({
          ...prev,
          Patient_Code: data.Patient_Code || data.Admission_No || '',
          Name: data.Patient_Name || '',
          Actual_Amount: data.Monthly_Fees ? data.Monthly_Fees * 31 : 0,
          Paid_Amount: 0,
          Balance: data.Monthly_Fees ? data.Monthly_Fees * 31 : 0,
        }));
      })
      .catch(err => console.error('Error fetching patient data:', err));
  }, [id]);

  // Update balance when Less_Amount changes
// Update balance when payment description or Less_Amount changes
useEffect(() => {
  if (!patient) return;

  let actual = 0;
  let paid = 0;

  if (paymentDesc === 'Monthly_Fee') {
    actual = (patient.Monthly_Fees || 0) * 31;
    paid = patient.Paid_Monthly || 0;
  } else if (paymentDesc === 'Machine') {
    actual = patient.Machine || 0; // fetch Machine value from Patient table
    paid = patient.Paid_Machine || 0; // fetch Paid_Machine from Patient table
  }

  const less = parseFloat(formData.Less_Amount) || 0;
  const balance = actual - paid - less;

  setFormData(prev => ({
    ...prev,
    Actual_Amount: actual,
    Paid_Amount: paid,
    Balance: balance
  }));
}, [paymentDesc, formData.Less_Amount, patient]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentDescChange = (desc) => {
    setPaymentDesc(desc);
  };

const handleSubmit = async () => {
  if (!paymentDesc) return alert('Please select Payment Description');
  if (!formData.Payment_Mode) return alert('Please select Payment Mode');

  // Only validate if BOTH Amount and Less_Amount are empty
  if (!formData.Amount && !formData.Less_Amount) {
    return alert('Please enter either Amount or Less Amount');
  }

  try {
    await axios.post(`http://localhost:8000/api/patient/${id}/payment`, {
      Payment_Desc: paymentDesc,
      Payment_Mode: formData.Payment_Mode,
      Amount: formData.Amount ? formData.Amount.toString() : null,
      Less_Amount: formData.Less_Amount ? formData.Less_Amount.toString() : null,
      Date: formData.Date,
    });
    alert('Payment Successful');
    window.location.href = '/patient_details';
  } catch (err) {
    console.error(err);
    alert('Payment Error');
  }
};

  return (
    <HospitalLayout>
      <div className="container mt-4">
        {/* Breadcrumb */}
        <nav className="breadcrumb bg-light text-dark px-3 py-2">
          <span className="breadcrumb-item">
            <a href="/" className="text-decoration-none text-dark">Patient</a>
          </span>
          <span className="breadcrumb-item active text-muted">Patient Payment</span>
        </nav>

        <h2 className="text-center bg-primary text-white py-2">Patient Payment Voucher</h2>

        <div className="row mt-4">
          {/* Patient Info */}
          <div className="col-md-6">
            <div className="card p-3">
              {patient.Upload_Image &&
                <img src={`http://localhost:8000/${patient.Upload_Image}`} alt="Patient" className="img-fluid rounded mb-3" />}
              <h5>Name: {patient.Patient_Name}</h5>
              <p>Patient Code: {patient.Patient_Code || patient.Admission_No}</p>
              <p>Diagnosis: {patient.Diagnosis}</p>
              <p>Date: {patient.Consultation_Date}</p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="col-md-6">
            <div className="form-container p-4 bg-white shadow rounded">
              <div className="form-group">
                <label>Patient Code</label>
                <input type="text" className="form-control" value={formData.Patient_Code} readOnly />
              </div>

              <div className="form-group">
                <label>Payment Date</label>
                <input type="date" className="form-control" name="Date" value={formData.Date} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>Patient Name</label>
                <input type="text" className="form-control" value={formData.Name} readOnly />
              </div>

              <div className="form-group">
                <label>Payment Mode</label>
                <select className="form-control" name="Payment_Mode" value={formData.Payment_Mode} onChange={handleChange}>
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

              <div className="form-group">
                <label>Payment Description</label><br />
                {['Monthly_Fee', 'Machine'].map(desc => (
                  <div className="form-check form-check-inline" key={desc}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="Payment_Desc"
                      value={desc}
                      checked={paymentDesc === desc}
                      onChange={() => handlePaymentDescChange(desc)}
                    />
                    <label className="form-check-label">{desc.replace('_', ' ')}</label>
                  </div>
                ))}
              </div>

              <div className="form-group">
                <label>Actual Amount</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input type="text" className="form-control" value={formData.Actual_Amount} readOnly />
                </div>
              </div>

              <div className="form-group">
                <label>Paid Amount</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input type="text" className="form-control" value={formData.Paid_Amount} readOnly />
                </div>
              </div>

              <div className="form-group">
                <label>Balance</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input type="text" className="form-control" value={formData.Balance} readOnly />
                </div>
              </div>

              <div className="form-group">
                <label>Less Amount</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    name="Less_Amount"
                    value={formData.Less_Amount}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Amount</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    name="Amount"
                    value={formData.Amount}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button className="btn btn-success w-100" onClick={handleSubmit}>
                Submit Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default PatientPaymentVoucher;
