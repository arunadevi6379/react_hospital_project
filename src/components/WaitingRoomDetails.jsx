import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import HospitalLayout from './HospitalLayout'; 
import $ from 'jquery';
import 'datatables.net';

const WaitingRoomDetails = () => {
  const [waitingData, setWaitingData] = useState([]);

  useEffect(() => {
    
    fetch('http://localhost:8000/api/waiting-room')
      .then(res => res.json())
      .then(data => {
        setWaitingData(data);
        setTimeout(() => {
          $('#vendorTable').DataTable();
        }, 100);
      });
  }, []);

  const formatDate = (dateString) => {
    const consultDate = new Date(dateString);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const format = (d) => d.toISOString().split('T')[0];

    if (format(consultDate) === format(today)) return 'Today';
    if (format(consultDate) === format(yesterday)) return 'Yesterday';
    return format(consultDate);
  };

  return (
     <HospitalLayout>
    <div className="container">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb bg-primary text-white p-2 rounded">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item active text-white" aria-current="page">Waiting Room Details</li>
        </ol>
      </nav>

      <h3 className="header-title text-center mt-3 bg-primary text-white p-2 rounded">Waiting Room Details</h3>

      <div className="text-end mb-3">
        <Link to="/waiting-room-form" className="btn btn-primary">
          <i className="fas fa-plus-square"></i>&nbsp; Add Room
        </Link>
      </div>

      <div className="table-responsive">
        <Table striped bordered hover id="vendorTable" className="text-center">
          <thead>
            <tr className="bg-success text-white">
              <th>S.No</th>
              <th>Patient Code</th>
              <th>Patient Name</th>
              <th>Room Type</th>
              <th>Room Date</th>
              <th>Room Amount</th>
              <th>Advance Amount</th>
            </tr>
          </thead>
          <tbody>
            {waitingData.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.Patient_Code}</td>
                <td>{item.Patient_Name}</td>
                <td>{item.Room_Type}</td>
                <td>{formatDate(item.Room_Date)}</td>
                <td>{parseFloat(item.Room_Amount) * 31}</td>
                <td>{item.Advance_Amount}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
     </HospitalLayout>
  );
};

export default WaitingRoomDetails;
