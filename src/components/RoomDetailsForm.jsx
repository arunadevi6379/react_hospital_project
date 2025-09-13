import React, { useState, useEffect } from 'react';
import HospitalLayout from './HospitalLayout'; 
export default function RoomBookingForm() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    Room_No: '',
    Patient_Code: '',
    Person_Name: '',
    Open_Date: new Date().toISOString().slice(0, 10),
    Discharge_Date: '',
    Room_Type: '',
  //  Narrator: '',
    Amount: '',
    Advanced_Amount: '',
  });
  const [loadingPatientName, setLoadingPatientName] = useState(false);

  // Fetch available rooms on mount
  useEffect(() => {
    fetch('http://localhost:8000/api/available-rooms')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load rooms');
        return res.json();
      })
      .then(data => setRooms(data))
      .catch(err => {
        console.error('Error fetching rooms:', err);
        alert('Error loading rooms');
      });
  }, []);

  // Fetch patient name when Patient_Code changes
  useEffect(() => {
    if (formData.Patient_Code.trim() === '') {
      setFormData(prev => ({ ...prev, Person_Name: '' }));
      return;
    }

    setLoadingPatientName(true);

    fetch('http://localhost:8000/api/patient-name', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Patient_Code: formData.Patient_Code }),
    })
      .then(res => {
        if (!res.ok) {
          if (res.status === 404) {
            // Patient not found
            return { name: null };
          }
          throw new Error('Failed to fetch patient name');
        }
        return res.json();
      })
      .then(data => {
        setLoadingPatientName(false);
        if (data.name) {
          setFormData(prev => ({ ...prev, Person_Name: data.name }));
        } else {
          setFormData(prev => ({ ...prev, Person_Name: '' }));
          alert('No patient found with this code');
        }
      })
      .catch(err => {
        setLoadingPatientName(false);
        console.error(err);
        alert('Error fetching patient name');
      });
  }, [formData.Patient_Code]);

  // Update Room_Type when Room_No changes
  useEffect(() => {
    const room = rooms.find(r => r.Room_No === formData.Room_No);
    setFormData(prev => ({
      ...prev,
      Room_Type: room ? room.Type : '',
    }));
  }, [formData.Room_No, rooms]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation example
    if (!formData.Room_No || !formData.Patient_Code || !formData.Person_Name || !formData.Amount) {
      alert('Please fill all required fields');
      return;
    }

    fetch('http://localhost:8000/api/book-room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(res => {
        if (!res.ok) {
          return res.json().then(data => {
            throw new Error(data.message || 'Failed to book room');
          });
        }
        return res.json();
      })
      .then(data => {
        alert('Room booked successfully!');
        // Reset form
        setFormData({
          Room_No: '',
          Patient_Code: '',
          Person_Name: '',
          Open_Date: new Date().toISOString().slice(0, 10),
          Discharge_Date: '',
          Room_Type: '',
         // Narrator: '',
          Amount: '',
          Advanced_Amount: '',
        });
      })
      .catch(err => {
        console.error(err);
        alert(err.message);
      });
  }

  return (
    <HospitalLayout>
    <div className="container mt-4">
      <h2>Room Details Form</h2>
      <form onSubmit={handleSubmit}>

        {/* Room Number Select */}
        <div className="mb-3">
          <label htmlFor="roomNo" className="form-label">Room No</label>
          <select
            id="roomNo"
            name="Room_No"
            className="form-control"
            value={formData.Room_No}
            onChange={handleChange}
            required
          >
            <option value="">Select a Room</option>
            {rooms.map(room => (
              <option key={room.Room_No} value={room.Room_No}>
                {room.Room_No} - {room.Type}
              </option>
            ))}
          </select>
        </div>

        {/* Patient Code Input */}
        <div className="mb-3">
          <label htmlFor="patientCode" className="form-label">Patient Code</label>
          <input
            type="text"
            id="patientCode"
            name="Patient_Code"
            className="form-control"
            value={formData.Patient_Code}
            onChange={handleChange}
            required
          />
        </div>

        {/* Person Name (Read Only) */}
        <div className="mb-3">
          <label htmlFor="personName" className="form-label">
            Person Name {loadingPatientName && <span>(Loading...)</span>}
          </label>
          <input
            type="text"
            id="personName"
            name="Person_Name"
            className="form-control"
            value={formData.Person_Name}
            readOnly
            required
          />
        </div>

        {/* Open Date */}
        <div className="mb-3">
          <label htmlFor="openDate" className="form-label">Open Date</label>
          <input
            type="date"
            id="openDate"
            name="Open_Date"
            className="form-control"
            value={formData.Open_Date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Discharge Date */}
        <div className="mb-3">
          <label htmlFor="dischargeDate" className="form-label">Discharge Date</label>
          <input
            type="date"
            id="dischargeDate"
            name="Discharge_Date"
            className="form-control"
            value={formData.Discharge_Date}
            onChange={handleChange}
          />
        </div>

        {/* Room Type (Read Only) */}
        <div className="mb-3">
          <label htmlFor="roomType" className="form-label">Room Type</label>
          <input
            type="text"
            id="roomType"
            name="Room_Type"
            className="form-control"
            value={formData.Room_Type}
            readOnly
          />
        </div>

        {/* Narrator */}
        {/* <div className="mb-3">
          <label htmlFor="narrator" className="form-label">Narrator</label>
          <textarea
            id="narrator"
            name="Narrator"
            className="form-control"
            rows="3"
            value={formData.Narrator}
            onChange={handleChange}
          ></textarea>
        </div> */}

        {/* Amount */}
        <div className="mb-3">
          <label htmlFor="amount" className="form-label">Amount</label>
          <input
            type="number"
            id="amount"
            name="Amount"
            className="form-control"
            value={formData.Amount}
            onChange={handleChange}
            required
            min="0"
          />
        </div>

        {/* Advanced Amount (Hidden) */}
        <input
          type="hidden"
          name="Advanced_Amount"
          value={formData.Advanced_Amount}
        />

        <button type="submit" className="btn btn-primary">Submit Room Details</button>
      </form>
    </div>
    </HospitalLayout>
  );
}
