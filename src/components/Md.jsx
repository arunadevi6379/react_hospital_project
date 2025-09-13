import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Tab, Tabs } from 'react-bootstrap';
import HospitalLayout from './HospitalLayout'; 

function formatDateLabel(dateStr) {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toISOString().split('T')[0];
}

function ExpenseTable({ id, data, totalId }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let sum = 0;
    data.forEach(item => sum += parseFloat(item.Amount || 0));
    setTotal(sum);
  }, [data]);

  return (
    <div className="tab-pane fade show active">
      <div className="table-responsive">
        <table id={id} className="table table-bordered expense-table">
          <thead className="table-success">
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment Type</th>
              <th>Narrator</th>
            </tr>
          </thead>
          <tbody>
            {data.map((expense, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{formatDateLabel(expense.Date)}</td>
                <td>{expense.Amount}</td>
                <td>{expense.Pay_Type}</td>
                <td>{expense.Narrator}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th></th>
              <th>Total</th>
              <th id={totalId}>{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</th>
              <th></th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default function MdExpensePage() {
  const [homeData, setHomeData] = useState([]);
  const [personalData, setPersonalData] = useState([]);
  const [foodData, setFoodData] = useState([]);
  const [travelData, setTravelData] = useState([]);
  const [donationData, setDonationData] = useState([]);
  const [carData, setCarData] = useState([]);

  // Fetch data from API
  useEffect(() => {
    axios.get('http://localhost:8000/api/expenses/mdoverview')  // Adjust URL if needed
      .then(res => {
        // Assuming API returns JSON with keys like home_full, personal_full etc.
        setHomeData(res.data.home_full || []);
        setPersonalData(res.data.personal_full || []);
        setFoodData(res.data.food_full || []);
        setTravelData(res.data.travel_full || []);
        setDonationData(res.data.donation_full || []);
        setCarData(res.data.car_full || []);
      })
      .catch(err => {
        console.error('Error fetching expense data:', err);
      });
  }, []);

  function calculateTotal(data) {
    const sum = data.reduce((acc, item) => acc + parseFloat(item.Amount || 0), 0);
    return sum.toLocaleString('en-IN', { minimumFractionDigits: 2 });
  }

  return (
    <HospitalLayout>
      <div className="container mt-5">
        <a href="/expense" className="btn btn-primary">Back</a><br /><br />
        <div className="d-flex justify-content-end mb-3">
          <a href="/expense_form" className="btn btn-primary">+Add Expense</a>
        </div>
        <h2 className="alert alert-info text-center text-primary">MD Expense Records</h2>

        <Tabs defaultActiveKey="home" className="mb-3">
          <Tab eventKey="home" title="Home Expenses">
            <ExpenseTable id="home" data={homeData} totalId="home_out" />
          </Tab>
          <Tab eventKey="personal" title="Personal Expenses">
            <ExpenseTable id="personal" data={personalData} totalId="personal_out" />
          </Tab>
          <Tab eventKey="food-travel" title="Food & Travel">
            <ExpenseTable id="food" data={[...foodData, ...travelData]} totalId="food_out" />
          </Tab>
          <Tab eventKey="donation" title="Donation">
            <ExpenseTable id="donation" data={donationData} totalId="donation_out" />
          </Tab>
          <Tab eventKey="car" title="Car Expenses">
            <ExpenseTable id="car" data={carData} totalId="pay_out" />
          </Tab>

          <Tab eventKey="balance_Sheet" title="Balance Sheet">
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-info">
                  <tr>
                    <th>Category</th>
                    <th>Total Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Home Expenses</td>
                    <td>{calculateTotal(homeData)}</td>
                  </tr>
                  <tr>
                    <td>Personal Expenses</td>
                    <td>{calculateTotal(personalData)}</td>
                  </tr>
                  <tr>
                    <td>Food</td>
                    <td>{calculateTotal(foodData)}</td>
                  </tr>
                  <tr>
                    <td>Travel</td>
                    <td>{calculateTotal(travelData)}</td>
                  </tr>
                  <tr>
                    <td>Donation</td>
                    <td>{calculateTotal(donationData)}</td>
                  </tr>
                  <tr>
                    <td>Car Expenses</td>
                    <td>{calculateTotal(carData)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Tab>
        </Tabs>
      </div>
    </HospitalLayout>
  );
}
