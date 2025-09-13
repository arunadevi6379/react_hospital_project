// src/components/RoomDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import { Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import HospitalLayout from './HospitalLayout'; 

const RoomDashboard = () => {
  const [roomsByHall, setRoomsByHall] = useState({});
  const [rooms, setRooms] = useState([]);
  const [filter, setFilter] = useState({ from: "", to: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch halls + cards
    axios
      .get("http://127.0.0.1:8000/api/rooms-by-hall")
      .then((res) => {
        setRoomsByHall(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching rooms-by-hall:", err);
        setLoading(false);
      });

    // Fetch table data
    axios
      .get("http://127.0.0.1:8000/api/rooms")
      .then((res) => {
        setRooms(res.data);
      })
      .catch((err) => {
        console.error("Error fetching rooms table data:", err);
      });
  }, []);

  // Discharge room
  const handleDischarge = async (patientCode, roomNo, patientName) => {
    if (!window.confirm("Are you sure you want to discharge this room?")) return;

    try {
      // 1️⃣ Discharge API
      await axios.post(
        "http://127.0.0.1:8000/api/room-discharge",
        { Patient_Code: patientCode, Room_No: roomNo },
        { headers: { "Accept": "application/json" } }
      );

      // 2️⃣ Insert into discharge_info
      await axios.post("http://127.0.0.1:8000/api/discharge-info", {
        Date: new Date().toISOString().split("T")[0],
        Patient_Name: patientName,
        Narrator: `Discharged from room ${roomNo}`,
        Patient_Code: patientCode,
      });

      alert("Patient discharged successfully");

      // 3️⃣ Refresh rooms
      const updatedRooms = await axios.get("http://127.0.0.1:8000/api/rooms");
      setRooms(updatedRooms.data);
    } catch (err) {
      console.error(err);
      alert("Failed to discharge room");
    }
  };

  const handleFilter = (e) => {
    e.preventDefault();
    console.log("Filter from:", filter.from, "to:", filter.to);
  };

  const actualTotal = rooms.reduce((sum, r) => sum + parseFloat(r.Amount || 0) * 31, 0);

  if (loading) return <div className="container mt-4">Loading rooms...</div>;

  return (
    <HospitalLayout>
      <div className="container mt-4">
        {/* HALLS + CARDS */}
        {Object.entries(roomsByHall).map(([hall, data]) => (
          <div key={hall} className="mb-5">
            <h3 className="text-info mb-3">{hall}</h3>
            <div className="row g-3">
              {[...data.available, ...data.occupied].map((room) => {
                const isAvailable = data.available.some(r => r.Room_No === room.Room_No);
                return (
                  <div key={room.Room_No} className="col-6 col-md-2">
                    <Link
                      to={isAvailable 
                        ? `/room_add_form_2?Room_No=${room.Room_No}&Room_Type=${encodeURIComponent(hall)}`
                        : `/room_view/${room.Room_No}`}
                      className="text-decoration-none"
                    >
                      <div className={`card text-white ${isAvailable ? "bg-success" : "bg-danger"}`}>
                        <div className="card-body text-center p-2">
                          <img
                            src="assets/icons/open-door.png"
                            alt="Open Door"
                            className="img-fluid mb-1"
                            style={{ maxHeight: "40px" }}
                          />
                          <h6 className="card-title mb-1">{room.Room_No}</h6>
                          <small>₹{room.Price}/day</small>
                          <div><small><strong>{isAvailable ? "Available" : "Occupied"}</strong></small></div>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* TABLE */}
        <div className="table-responsive">
          <Table striped bordered hover className="text-center align-middle">
            <thead className="table-success">
              <tr>
                <th>S.No</th>
                <th>Room No</th>
                <th>Person Name</th>
                <th>Open Date</th>
                <th>Discharge Date</th>
                <th>Room Type</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room, idx) => {
                const openDate = moment(room.Open_Date).format("YYYY-MM-DD");
                const today = moment().format("YYYY-MM-DD");
                const yesterday = moment().subtract(1, "day").format("YYYY-MM-DD");
                const labelDate = openDate === today ? "Today" : openDate === yesterday ? "Yesterday" : openDate;
                const totalAmount = (parseFloat(room.Amount || 0) * 31).toFixed(2);

                return (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td>{room.Room_No}</td>
                    <td>{room.Person_Name}</td>
                    <td>{labelDate}</td>
                    <td>{room.Discharge_Date || "-"}</td>
                    <td>{room.Room_Type}</td>
                    <td>₹{Number(totalAmount).toLocaleString()}</td>
                    <td>
                      {/* <Link to={`/room_view/${room.Room_No}`} className="btn btn-sm btn-outline-info me-2">View</Link> */}
                      <button
                        className="btn btn-sm btn-outline-dark"
                        disabled={room.Booking_Status === "discharged"}
                        onClick={() => handleDischarge(room.Patient_Code, room.Room_No, room.Person_Name)}
                      >
                        Discharge
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="6" className="text-end fw-bold">Total</td>
                <td className="fw-bold">₹{actualTotal.toLocaleString()}</td>
                <td></td>
              </tr>
            </tfoot>
          </Table>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default RoomDashboard;
