// src/components/RoomView.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import HospitalLayout from './HospitalLayout';

const RoomView = () => {
  const { Room_No } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (Room_No) {
      fetchRoom();
    }
  }, [Room_No]);

  const fetchRoom = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/room-view?Room_No=${Room_No}`);
      setRoom(res.data);
    } catch (err) {
      console.error(err);
      setRoom(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <HospitalLayout><div className="container mt-5 text-center">Loading...</div></HospitalLayout>;
  if (!room) return <HospitalLayout><div className="container mt-5 text-center">Room not found</div></HospitalLayout>;

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <Link to="/room-details" className="btn btn-primary mb-3">Back</Link>
        <h3 className="alert alert-info text-center">Room Info</h3>

        <div className="row mb-4">
          <div className="col-2"><strong>Room Number:</strong><p>{room.Room_No}</p></div>
          <div className="col-2"><strong>Patient Code:</strong><p>{room.Patient_Code}</p></div>
          <div className="col-2"><strong>Person Name:</strong><p>{room.Person_Name}</p></div>
          <div className="col-2"><strong>Open Date:</strong><p>{room.Open_Date}</p></div>
          <div className="col-2"><strong>Discharge Date:</strong><p>{room.Discharge_Date || "-"}</p></div>
          <div className="col-2"><strong>Room Type:</strong><p>{room.Room_Type}</p></div>
        </div>

        <div className="row mb-4">
          <div className="col-4"><strong>Amount:</strong><p>{room.Amount}</p></div>
          <div className="col-4"><strong>Narrator:</strong><p>{room.Narrator || "-"}</p></div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default RoomView;
