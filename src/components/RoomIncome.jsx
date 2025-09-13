import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout'; 

const RoomIncomeDetails = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/room-income')
      .then(res => {
        setRooms(res.data); // ✅ API already returns array with Actual_Amount, Paid_Amount, Pending
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="alert alert-info text-center text-success">Room Income Details</h2>

        {new URLSearchParams(window.location.search).get("payment_success") === 'true' && (
          <div className="alert alert-success" role="alert">
            <strong>Payment Successful!</strong> The payment was successfully processed.
          </div>
        )}

        {new URLSearchParams(window.location.search).get("patient_success") === 'true' && (
          <div className="alert alert-success" role="alert">
            <strong>Room Added Successful!</strong> The patient was successfully added.
          </div>
        )}

        <div className="text-end mb-3">
          <a href="room_add_form" className="btn btn-primary">+ADD NEW</a>
        </div>

        <div className="row mb-4">
          <div className="col-md-4 col-12 text-md-end text-center">
            <button className="btn btn-danger me-2" onClick={() => window.downloadPDF?.()}>Download PDF</button>
            <button className="btn btn-success" onClick={() => window.downloadExcel?.()}>Download Excel</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-center" id="myTable">
            <thead className="table-success">
              <tr>
                <th>S.No</th>
                <th>Room No</th>
                <th>Person Name</th>
                <th>Open Date</th>
                <th>Discharge Date</th>
                <th>Room Type</th>
                <th>Amount (Actual)</th>
                <th>Paid</th>
                <th>Pending</th>
                {/* <th>Status</th> */}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{room.Room_No}</td>
                  <td>{room.Person_Name}</td>
                  <td>{room.Open_Date}</td>
                  <td>{room.Discharge_Date}</td>
                  <td>{room.Room_Type}</td>
                  <td>{Math.round(room.Actual_Amount).toLocaleString()}</td>
                  <td>{Math.round(room.Paid_Amount).toLocaleString()}</td>
                  <td>{Math.round(room.Pending).toLocaleString()}</td>
                  <td>
                    {/* <a href={`room_discharge?Admission_No=${room.Patient_Code}&Room_No=${room.Room_No}`}>
                      <button
                        type="button"
                        style={{ backgroundColor: 'pink' }}
                        disabled={room.Booking_Status === 'discharged'}
                      >
                        Discharge
                      </button>
                    </a> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-center mt-3">
          <nav aria-label="Page navigation example">
            <ul id="pagination" className="pagination"></ul>
          </nav>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default RoomIncomeDetails;
