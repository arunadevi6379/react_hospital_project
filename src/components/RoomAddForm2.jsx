// src/components/RoomForm.jsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import HospitalLayout from "./HospitalLayout";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const RoomForm = () => {
  const query = useQuery();
  const navigate = useNavigate();

  const roomNo = query.get("Room_No");
  const roomType = query.get("Room_Type");

  const [formData, setFormData] = useState({
    Room_No: roomNo || "",
    Room_Type: roomType || "",
    Patient_Code: "",
    Person_Name: "",
    Open_Date: new Date().toISOString().split("T")[0],
    Discharge_Date: "",
    Narrator: "",
    Amount: "",
    Advanced_Amount: "",
  });

  // Auto-fill patient name based on code
  useEffect(() => {
    const fetchPatientName = async () => {
      if (!formData.Patient_Code) {
        setFormData((prev) => ({ ...prev, Person_Name: "" }));
        return;
      }
      try {
        const res = await axios.post(
          "http://127.0.0.1:8000/api/patient-name",
          { Patient_Code: formData.Patient_Code }
        );
        if (res.data.name) {
          setFormData((prev) => ({ ...prev, Person_Name: res.data.name }));
        } else {
          setFormData((prev) => ({ ...prev, Person_Name: "" }));
          alert("No patient found with this code");
        }
      } catch (err) {
        console.error("Error fetching patient name:", err);
        alert("Error fetching patient name");
      }
    };

    fetchPatientName();
  }, [formData.Patient_Code]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/book-room", formData, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Room details submitted successfully!");
      navigate("/room_details");
    } catch (err) {
      console.error("Error submitting room:", err);
      alert("Failed to submit room details.");
    }
  };

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="alert alert-info text-center">Room Details Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Room No</label>
            <input
              type="text"
              className="form-control"
              name="Room_No"
              value={formData.Room_No}
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Room Type</label>
            <input
              type="text"
              className="form-control"
              name="Room_Type"
              value={formData.Room_Type}
              readOnly
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Patient Code</label>
            <input
              type="text"
              className="form-control"
              name="Patient_Code"
              value={formData.Patient_Code}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Person Name</label>
            <input
              type="text"
              className="form-control"
              name="Person_Name"
              value={formData.Person_Name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Open Date</label>
            <input
              type="date"
              className="form-control"
              name="Open_Date"
              value={formData.Open_Date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Discharge Date</label>
            <input
              type="date"
              className="form-control"
              name="Discharge_Date"
              value={formData.Discharge_Date}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Narrator</label>
            <textarea
              className="form-control"
              name="Narrator"
              value={formData.Narrator}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Amount / per day</label>
            <input
              type="number"
              className="form-control"
              name="Amount"
              value={formData.Amount}
              onChange={handleChange}
              required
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
};

export default RoomForm;
