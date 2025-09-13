import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ExpenseForm(){
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));
  const [expenseName, setExpenseName] = useState('');
  const [mdExpense, setMdExpense] = useState('home');
  const [employee, setEmployee] = useState('');
  const [amount, setAmount] = useState('');
  const [payType, setPayType] = useState('');
  const [narrator, setNarrator] = useState('');
  const [staff, setStaff] = useState([]);
  const [payTypeHintVisible, setPayTypeHintVisible] = useState(false);

  useEffect(()=>{
    // fetch staff list from Laravel API
    axios.get('http://localhost:8000/api/staff')
      .then(res => setStaff(res.data))
      .catch(err => {
        console.error('Failed to load staff', err);
        setStaff([]);
      });
  }, []);

  function resetForm(){
    setDate(new Date().toISOString().slice(0,10));
    setExpenseName('');
    setMdExpense('home');
    setEmployee('');
    setAmount('');
    setPayType('');
    setNarrator('');
    setPayTypeHintVisible(false);
  }

  function submitHandler(e){
    e.preventDefault();

    const payload = {
      Date: date,
      Expense_Name: expenseName,
      md_expense: mdExpense,
      Employee: employee,
      Amount: amount,
      Pay_Type: payType,
      Narrator: narrator
    };

    axios.post('http://localhost:8000/api/expenses', payload)
      .then(res => {
        alert('Expense submitted successfully');
        resetForm();
      })
      .catch(err => {
        console.error(err);
        alert('Failed to submit expense');
      });
  }

  // based on original logic: show/hide fields and disable pay options
  const showMd = expenseName === 'MD_Expense';
  const showSalary = expenseName === 'Salary' || expenseName === 'Salary_Advance';
  const isWithdrawOrDeposit = (expenseName === 'withdraw' || expenseName === 'deposit');

  return (
    <div className="main-content">
      <div className="container my-5">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="#">Home</a></li>
            <li className="breadcrumb-item active" aria-current="page">Expense Form</li>
          </ol>
        </nav>

        <h3 className="header-title text-center bg-primary mb-4 text-white p-3">Expense Form</h3>

        <div className="form-container">
          <form id="expenseForm" onSubmit={submitHandler}>

            {/* Date */}
            <div className="mb-3">
              <label className="form-label">Date</label>
              <input type="date" className="form-control" name="Date" value={date} onChange={e=>setDate(e.target.value)} required />
            </div>

            {/* Expense Name */}
            <div className="mb-3">
              <label className="form-label">Expense Name</label>
              <select className="form-control" id="expenseName" name="Expense_Name" value={expenseName} onChange={e=>{setExpenseName(e.target.value); setPayTypeHintVisible(false);}} required>
                <option value="">SELECT</option>
                <option value="Cheque">Cheque</option>
                <option value="Office_Expense">Office Expense</option>
                <option value="Salary">Salary</option>
                <option value="Salary_Advance">Salary Advance</option>
                <option value="MD_Expense">MD Expense</option>
                <option value="Admin_Expense">Admin Expense</option>
                <option value="Vendor_Expense">Vendor Expense</option>
                <option value="Machine_Materials">Machine Materials</option>
                <option value="Fitting/Accessories_of_Machine">Fitting/Accessories of Machine</option>
                <option value="Other_Branch_Expense">Other Branch Expenses</option>
                <option value="Withdraw" hidden>Withdraw</option>
                <option value="Deposit" hidden>Deposit</option>
              </select>
            </div>

            {/* MD Expense */}
            {showMd && (
              <div className="mb-3" id="mdExpenseContainer">
                <label className="form-label">MD Expense</label>
                <select className="form-control" id="mdexpense" name="md_expense" value={mdExpense} onChange={e=>setMdExpense(e.target.value)}>
                  <option value="home">Home Expense</option>
                  <option value="personal">Personal Expense</option>
                  <option value="food">Food Expense</option>
                  <option value="travel">Travel Expense</option>
                  <option value="car">Car Expense</option>
                  <option value="donation">Donation Expense</option>
                </select>
              </div>
            )}

            {/* Salary Employee Selection */}
            {showSalary && (
              <div className="mb-3" id="salaryContainer">
                <label className="form-label">Employee</label>
                <select className="form-control" id="salaryexpense" name="Employee" value={employee} onChange={e=>setEmployee(e.target.value)}>
                  <option value="">Select Employee</option>
                  {staff.map((s, idx) => (
                    <option key={idx} value={s.Employee}>{s.Employee}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Amount */}
            <div className="mb-3">
              <label className="form-label">Amount</label>
              <input type="number" className="form-control" name="Amount" placeholder="Enter amount" value={amount} onChange={e=>setAmount(e.target.value)} required />
            </div>

            {/* Pay Type */}
            <div className="mb-3">
              <label className="form-label pay-type-label">Pay Type</label>
              <select className="form-control" name="Pay_Type" id="paytype" value={payType} onChange={e=>setPayType(e.target.value)}>
                <option value="">SELECT</option>
                <option value="axis" disabled={isWithdrawOrDeposit && ("cash" || "md")}>AXIS Bank</option>
                <option value="City_Union">City Union</option>
                <option value="cash" disabled={isWithdrawOrDeposit}>Cash</option>
                <option value="icici">ICICI Bank</option>
                <option value="Karnataka_Bank">Karnataka Bank</option>
                <option value="Equitas_small_finance">Equitas Small Finance</option>
                <option value="md" disabled={isWithdrawOrDeposit}>MD</option>
                <option value="indian">Indian Bank</option>
              </select>
              {isWithdrawOrDeposit && <small style={{color:'red', display:'inline'}}>Only bank options allowed!</small>}
            </div>

            {/* Narrator */}
            <div className="mb-3">
              <label className="form-label">Narrator</label>
              <textarea className="form-control" name="Narrator" rows={3} placeholder="Enter any additional information..." value={narrator} onChange={e=>setNarrator(e.target.value)}></textarea>
            </div>

            {/* Submit & Reset */}
            <div className="d-flex justify-content-center mt-4">
              <button type="submit" className="btn btn-primary me-2">Submit</button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>Reset</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
