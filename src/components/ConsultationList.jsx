import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/custom.css';
import { Table, Button, Container, Alert, Form } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import HospitalLayout from './HospitalLayout'; 
import { Link } from 'react-router-dom';

const ConsultationList = () => {
  const [consultants, setConsultants] = useState([]);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [patientSuccess, setPatientSuccess] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/consultations')
      .then((res) => setConsultants(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Detect query params on location change
 useEffect(() => {
    // Fetch data etc
  }, []);

  useEffect(() => {
    if (location.state?.paymentSuccess) {
      setPaymentSuccess(true);

      // Clear alert after 30 seconds
      const timer = setTimeout(() => setPaymentSuccess(false), 30000);

      // Clean location state so alert won't show again if page refreshed or navigated back
      window.history.replaceState({}, document.title);

      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const calculateTotal = () => {
    return consultants.reduce((total, item) => total + parseFloat(item.Consultation_Fee || 0), 0);
  };

  return (
    <HospitalLayout> 

      <Container className="my-5">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/" style={{ textDecoration: 'none' }}>
                Home
              </a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Consultation Details
            </li>
          </ol>
        </nav>

        <h1 className="text-center header-title mb-4">Consultation Details</h1>

        {paymentSuccess && (
          <Alert variant="success" className="fade-out">
            <strong>Payment Successful!</strong> The payment was successfully processed.
          </Alert>
        )}

        {patientSuccess && (
          <Alert variant="success" className="fade-out">
            <strong>Patient Added Successfully!</strong> The patient was successfully added.
          </Alert>
        )}

        <Form action="consultant_fetch.php" method="GET" className="mb-3 d-flex align-items-center gap-2">
          <Form.Label htmlFor="dt_from">From:</Form.Label>
          <Form.Control type="date" id="dt_from" name="dt_from" required style={{ maxWidth: '180px' }} />
          <Form.Label htmlFor="dt_to">To:</Form.Label>
          <Form.Control type="date" id="dt_to" name="dt_to" required style={{ maxWidth: '180px' }} />
          <Button type="submit" variant="primary">
            Filter
          </Button>
        </Form>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <Button className="btn add-button btn-primary" onClick={() => navigate('/add-consultation')}>
            <span className="btn-label">
              <i className="fas fa-plus-square"></i> Add Consultation
            </span>
          </Button>
        </div>

        <div className="table-responsive">
          <Table id="mTable" bordered hover className="table-hover">
            <thead className="table-header">
              <tr>
                <th>S.No</th>
                <th>Consultation No</th>
                <th>Patient Name</th>
                <th>Mobile Number</th>
                <th>Payment</th>
                <th>Narration</th>
                <th>Profile</th>
                <th>Pay</th>
              </tr>
            </thead>
            <tbody>
              {consultants.map((c, index) => (
               <tr key={c.id}>
  <td>{index + 1}</td>
  <td>{c.Consultation_No}</td>
  <td>{c.Patient_Name}</td>
  <td>{c.Mobile_Number}</td>
  <td>{parseFloat(c.Consultation_Fee).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
  <td>{c.Narration}</td>
  <td className="text-center">
    <Link to={`/consultant-profile/${c.id}`}>
      <i className="fas fa-user-circle table-icons"></i> 
    </Link>
  </td>
  <td className="text-center">
    <Link to={`/consultator_payment/${c.id}`}>
      <i className="fas fa-wallet table-icons" style={{ color: '#28a31dff' }}></i>
    </Link>
  </td>
</tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}></td>
                <td>Total</td>
                <td></td>
                <td id="pay_out">
                  {calculateTotal().toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td colSpan={3}></td>
              </tr>
            </tfoot>
          </Table>
        </div>
      </Container>

    </HospitalLayout> 
  );
};

export default ConsultationList;
