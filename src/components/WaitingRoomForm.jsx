import React, { useState } from "react";
import axios from "axios";
import HospitalLayout from './HospitalLayout'; 
export default function WaitingRoomForm() {
  const [formData, setFormData] = useState({
    Patient_Code: "",
    Patient_Name: "",
    Room_Type: "front_hall",
    Room_Date: new Date().toISOString().split("T")[0],
    Room_Amount: "",
    Advance_Amount: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchPatientName = async () => {
    if (!formData.Patient_Code.trim()) return;

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/patient-name", {
        Patient_Code: formData.Patient_Code
      });

      setFormData({ ...formData, Patient_Name: res.data.name });
    } catch (err) {
      alert(err.response?.data?.error || "Error fetching patient name");
      setFormData({ ...formData, Patient_Name: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/waiting-room", formData);
      alert("Room details saved successfully!");
      setFormData({
        Patient_Code: "",
        Patient_Name: "",
        Room_Type: "front_hall",
        Room_Date: new Date().toISOString().split("T")[0],
        Room_Amount: "",
        Advance_Amount: ""
      });
    } catch (err) {
      alert("Error saving room details");
    }
  };

  return (
    <HospitalLayout>
    <div className="container mt-4">
      <h2 className="alert alert-info text-center text-success mt-4">Waiting Room Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Patient Code</label>
          <input
            type="text"
            className="form-control"
            name="Patient_Code"
            value={formData.Patient_Code}
            onChange={handleChange}
            onBlur={fetchPatientName}
            required
          />
        </div>

        <div className="mb-3">
          <label>Patient Name</label>
          <input
            type="text"
            className="form-control"
            name="Patient_Name"
            value={formData.Patient_Name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Room Type</label>
          <select
            className="form-control"
            name="Room_Type"
            value={formData.Room_Type}
            onChange={handleChange}
          >
            <option value="front_hall">Front Hall</option>
            <option value="date_hall">Date Hall</option>
            <option value="grant_hall">Grant Hall</option>
            <option value="premium_A/C_hall">Premium A/C Hall</option>
            <option value="pothis_hall">Pothis Hall</option>
            <option value="premium_bed_hall">Premium Bed Hall</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Room Date</label>
          <input
            type="date"
            className="form-control"
            name="Room_Date"
            value={formData.Room_Date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Room Amount/day</label>
          <input
            type="number"
            className="form-control"
            name="Room_Amount"
            value={formData.Room_Amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Advance Amount</label>
          <input
            type="number"
            className="form-control"
            name="Advance_Amount"
            value={formData.Advance_Amount}
            onChange={handleChange}
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary">
            Submit Room Details
          </button>
        </div>
      </form>
    </div>
    </HospitalLayout>
  );
}
