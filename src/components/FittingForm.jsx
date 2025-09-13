import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout';
import axios from 'axios';

const FittingForm = () => {
  const [formData, setFormData] = useState({
    Date: new Date().toISOString().split('T')[0],
    Name: '',
    Remarks: '',
    Amount: '',
    Pay_Type: ''
  });

  const [expenses, setExpenses] = useState([]);

  // Fetch existing fitting details
  useEffect(() => {
    axios.get('http://localhost:8000/api/fitting-details')
      .then(res => {
        console.log('Fitting details:', res.data);
        setExpenses(Array.isArray(res.data.expenses) ? res.data.expenses : []);
      })
      .catch(err => console.error(err));
  }, []);

  const remarksOptions = [
    "afo_pending_amt", "stick", "file/belt", "black_belt", "u_arch(both)",
    "change_mica/paiting", "upper_track", "side_stand", "jaising_belt",
    "motter", "rocket", "iconcalibar", "a4", "calibar", "porsal"
  ];

  const payTypes = [
    "City_Union", "axis", "cash", "icici", "karur vysya bank",
    "Equitas_small_finance", "md", "indian"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/fitting-machine', formData);
      console.log('POST response:', res.data);

      alert('Fitting entry saved successfully!');

      // Reset form
      setFormData({
        Date: new Date().toISOString().split('T')[0],
        Name: '',
        Remarks: '',
        Amount: '',
        Pay_Type: ''
      });

      // Optionally refresh table
      setExpenses(prev => [...prev, res.data]); // Assuming backend returns the saved object

    } catch (err) {
      console.error(err);
      alert('Error saving fitting entry.');
    }
  };

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <a href="/fitting_details" className="btn btn-primary mb-3">Back</a>

        <h2 className="alert alert-info text-center text-success mt-4">
          Fitting/Accessories of Machine
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Date</label>
            <input type="date" className="form-control" name="Date" value={formData.Date} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" name="Name" value={formData.Name} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Remarks</label>
            <input list="remarksOptions" className="form-control" name="Remarks" value={formData.Remarks} onChange={handleChange} placeholder="Type or select..." />
            <datalist id="remarksOptions">
              {remarksOptions.map((opt, idx) => (
                <option key={idx} value={opt} />
              ))}
            </datalist>
          </div>

          <div className="mb-3">
            <label className="form-label">Amount</label>
            <input type="number" className="form-control" name="Amount" value={formData.Amount} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Pay Type</label>
            <select className="form-control" name="Pay_Type" value={formData.Pay_Type} onChange={handleChange} required>
              <option value="">SELECT</option>
              {payTypes.map((type, idx) => (
                <option key={idx} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </HospitalLayout>
  );
};

export default FittingForm;
