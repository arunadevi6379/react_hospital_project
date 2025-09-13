import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout';

const VendorForm = () => {
  const [vendorName, setVendorName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [billNo, setBillNo] = useState('');
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0]);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [machine, setMachine] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [narrator, setNarrator] = useState('');
  const [machines, setMachines] = useState([]);  // array of objects with capitalized keys
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const addMachine = (e) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);

    if (!machine.trim() || !quantity || !price) {
      alert('Please fill in Machine, Quantity, and Price fields');
      return;
    }

    const qtyNum = parseFloat(quantity);
    const priceNum = parseFloat(price);

    if (isNaN(qtyNum) || qtyNum <= 0 || isNaN(priceNum) || priceNum <= 0) {
      alert('Quantity and Price must be positive numbers');
      return;
    }

    const total = qtyNum * priceNum;

    const newMachine = {
      Machine: machine.trim(),
      Quantity: qtyNum,
      Price: priceNum,
      Total: total,
      Narrator: narrator.trim(),
      Bill_No: billNo.trim()
    };

    setMachines([...machines, newMachine]);

    // Clear inputs
    setMachine('');
    setQuantity('');
    setPrice('');
    setNarrator('');
  };

  const removeRow = (index) => {
    setSuccess(null);
    setError(null);
    const newMachines = [...machines];
    newMachines.splice(index, 1);
    setMachines(newMachines);
  };

  const getTotalAmount = () => {
    return machines.reduce((sum, m) => sum + m.Total, 0).toFixed(2);
  };

  const submitForm = (e) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);

    if (!vendorName.trim() || !mobileNumber.trim() || !billNo.trim() || !orderDate || !deliveryDate) {
      setError('Please fill all required fields');
      return;
    }

    if (machines.length === 0) {
      setError('Please add at least one machine before submitting');
      return;
    }

    const payload = {
      Vendor_Name: vendorName.trim(),
      Mobile_Number: mobileNumber.trim(),
      Bill_No: billNo.trim(),
      Order_Date: orderDate,
      Delivery_Date: deliveryDate,
      data: machines,
    };

    axios.post('http://localhost:8000/api/vendors', payload)
      .then(res => {
        if (res.data.success) {
          setSuccess(res.data.message);
          setError(null);
          setMachines([]);
          setMachine('');
          setQuantity('');
          setPrice('');
          setNarrator('');
          // Optionally redirect after delay
          setTimeout(() => {
            window.location.href = '/vendor_details';
          }, 2000);
        } else {
          setError(res.data.message || 'Failed to add vendor');
          setSuccess(null);
        }
      })
      .catch(err => {
        console.error('Submit Error:', err);
        if (err.response) {
          setError(`Server responded with: ${err.response.status} ${err.response.data.message || ''}`);
        } else if (err.request) {
          setError('No response received from server.');
        } else {
          setError(`Error: ${err.message}`);
        }
        setSuccess(null);
      });
  };

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="text-center bg-primary text-white p-2">Vendor Form</h2>

        <form>
          <div className="row mb-3">
            <div className="col-md-3">
              <label>Vendor Name</label>
              <input
                className="form-control"
                value={vendorName}
                onChange={e => setVendorName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-3">
              <label>Mobile Number</label>
              <input
                className="form-control"
                value={mobileNumber}
                onChange={e => setMobileNumber(e.target.value)}
                required
              />
            </div>
            <div className="col-md-3">
              <label>Bill No</label>
              <input
                className="form-control"
                value={billNo}
                onChange={e => setBillNo(e.target.value)}
                required
              />
            </div>
            <div className="col-md-3">
              <label>Order Date</label>
              <input
                type="date"
                className="form-control"
                value={orderDate}
                onChange={e => setOrderDate(e.target.value)}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-3">
              <label>Delivery Date</label>
              <input
                type="date"
                className="form-control"
                value={deliveryDate}
                onChange={e => setDeliveryDate(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label>Machine</label>
              <input
                className="form-control"
                value={machine}
                onChange={e => setMachine(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <label>Quantity</label>
              <input
                type="number"
                className="form-control"
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
                min="0"
              />
            </div>
            <div className="col-md-2">
              <label>Price</label>
              <input
                type="number"
                className="form-control"
                value={price}
                onChange={e => setPrice(e.target.value)}
                min="0"
              />
            </div>
            <div className="col-md-2 d-flex align-items-end">
              <button className="btn btn-warning w-100" onClick={addMachine}>Add Machine</button>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-12">
              <label>Narrator</label>
              <textarea
                className="form-control"
                value={narrator}
                onChange={e => setNarrator(e.target.value)}
              ></textarea>
            </div>
          </div>
        </form>

        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>S.No</th>
              <th>Bill No</th>
              <th>Machine</th>
              <th>Narrator</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((row, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{row.Bill_No}</td>
                <td>{row.Machine}</td>
                <td>{row.Narrator}</td>
                <td>{row.Quantity}</td>
                <td>{row.Price}</td>
                <td>{row.Total.toFixed(2)}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => removeRow(index)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="6" className="text-end fw-bold">Total</td>
              <td colSpan="2">{getTotalAmount()}</td>
            </tr>
          </tfoot>
        </table>

        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <button className="btn btn-success float-end" onClick={submitForm}>
          Submit
        </button>
      </div>
    </HospitalLayout>
  );
};

export default VendorForm;
