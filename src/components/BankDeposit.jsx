import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Form, Nav, Tab } from "react-bootstrap";
import HospitalLayout from "./HospitalLayout";

const BankDeposit = () => {
  const [activeTab, setActiveTab] = useState("ICICI");
  const [allDeposits, setAllDeposits] = useState({});
  const [filter, setFilter] = useState("");

  const banks = [
    { name: "ICICI", url: "http://localhost:8000/api/bank/icici" },
    { name: "INDIAN", url: "http://localhost:8000/api/bank/indian" },
    { name: "HandOverToMD", url: "http://localhost:8000/api/bank/md" },
    { name: "Karnataka", url: "http://localhost:8000/api/bank/karnataka" },
    { name: "Equitas", url: "http://localhost:8000/api/bank/equitas" },
    { name: "CityUnion", url: "http://localhost:8000/api/bank/city_union" },
    { name: "Axis", url: "http://localhost:8000/api/bank/axis" },
  ];

  useEffect(() => {
    const currentBank = banks.find((b) => b.name === activeTab);
    if (!currentBank) return;

    axios
      .get(currentBank.url)
      .then((res) => {
        setAllDeposits((prev) => ({
          ...prev,
          [activeTab]: res.data,
        }));
      })
      .catch((err) => console.error(err));
  }, [activeTab]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const consultDate = new Date(dateStr).toISOString().split("T")[0];
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    if (consultDate === today) return "Today";
    if (consultDate === yesterday) return "Yesterday";
    return consultDate;
  };

 const renderUnifiedTable = (bankData) => {
  if (!bankData) return null;

  const allEntries = [];

  // Define all payment keys you have
  const paymentKeys = [
    // Patients
    "patient_pays", "patient_pay", "patient_payment",
    "patient_cu", "patient_kar", "patient_equitas", "patient_md",
    // Consultants
    "consultant_pays", "consultant_pay","consultant_payment",
    "consultant_cu", "consultant_kar", "consultant_equitas", "consultant_md",
    // Expenses
    "expense_pays", "expense_pay","expense_payment",
    "expense_cu", "expense_kar", "expense_equits",
    // Vendors
    "vendor_pays", "vendor_pay","vendor_payment",
    "vendor_cu", "vendor_kar", "vendor_equitas", "vendor_md",
    // Deposits
    "deposit_pays", "deposit_pay","deposit_payment",
    "deposit_cu", "deposit_kar", "deposit_equitas", "deposit_md",
    // Fitting
    "fitting_pays", "fitting_pay","fitting_payment",
    "fitting_cu", "fitting_kar", "fitting_equitas", "fitting_md",
  ];

  // Label map for Type column
  const typeLabel = {
  // Patients
  patient_pays: "Patient",
  patient_pay: "Patient",
  patient_payment: "Patient",
  patient_cu: "Patient",
  patient_kar: "Patient",
  patient_equitas: "Patient",
  patient_md: "Patient",
  // Consultants
  consultant_pays: "Consultant",
  consultant_pay: "Consultant",
  consultant_payment: "Consultant",
  consultant_cu: "Consultant",
  consultant_kar: "Consultant",
  consultant_equitas: "Consultant",
  consultant_md: "Consultant",
  // Vendors
  vendor_pays: "Vendor",
  vendor_pay: "Vendor",
  vendor_payment: "Vendor",
  vendor_cu: "Vendor",
  vendor_kar: "Vendor",
  vendor_equitas: "Vendor",
  vendor_md: "Vendor",
  // Expenses
  expense_pays: "Expense",
  expense_pay: "Expense",
  expense_payment: "Expense",
  expense_cu: "Expense",
  expense_kar: "Expense",
  expense_equitas: "Expense",
  // Deposits / Withdrawals
  deposit_pays: "Deposit",
  deposit_pay: "Deposit",
  deposit_payment: "Deposit",
  deposit_cu: "Deposit",
  deposit_kar: "Deposit",
  deposit_equitas: "Deposit",
  deposit_md: "Deposit",
  withdraw_pays: "Withdraw",
  withdraw_pay: "Withdraw",
  // Fitting
  fitting_pays: "Fitting",
  fitting_pay: "Fitting",
  fitting_payment: "Fitting",
  fitting_cu: "Fitting",
  fitting_kar: "Fitting",
  fitting_equitas: "Fitting",
  fitting_md: "Fitting",

};

  // Merge all entries
  paymentKeys.forEach((key) => {
    if (bankData[key]) {
      bankData[key].forEach((item) => allEntries.push({ ...item, type: typeLabel[key] }));
    }
  });

  // Filter by search
  const filtered = allEntries.filter(
    (e) =>
      (e.Name?.toLowerCase().includes(filter.toLowerCase()) ||
      e.to_acc?.toLowerCase().includes(filter.toLowerCase()) ||
      e.consultant_name?.toLowerCase().includes(filter.toLowerCase()) ||
      e.Expense_Name?.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="table-responsive">
      <Table bordered hover className="expense-table">
        <thead className="table-success">
          <tr>
            <th>S.No</th>
            <th>Type</th>
            <th>Date</th>
            <th>Name / Details</th>
            <th>Amount</th>
            <th>Remarks / Code</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((item, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{item.type}</td>
                <td>{item.Date || item.payment_date || "-"}</td>
                <td>{item.Name || item.Expense_Name || item.consultant_name || item.to_acc || "-"}</td>
                <td>{item.Amount || item.amount || "-"}</td>
                <td>{item.Remarks || item.Narrator || item.Patient_Code || item.consultant_code || item.Bill_No || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center">No records found</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};


  return (
    <HospitalLayout>
      <Container className="mt-4">
        <a href="/expense" className="btn btn-primary mb-3">Back</a>
        <h4 className="alert alert-success text-center">Bank Deposit</h4>

        <Nav
          variant="pills"
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k)}
          className="mb-3"
        >
          {banks.map((bank) => (
            <Nav.Item key={bank.name}>
              <Nav.Link eventKey={bank.name}>{bank.name}</Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        <Form.Group controlId="search">
          <Form.Control
            type="text"
            placeholder="Search by name..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="mb-3"
          />
        </Form.Group>

        <Tab.Content>
          {banks.map((bank) => {
            const bankData = allDeposits[bank.name];
            if (!bankData) return null;

            return (
              <Tab.Pane eventKey={bank.name} active={activeTab === bank.name} key={bank.name}>
                <p><b>Total Amount:</b> ₹ {bankData.total || 0}</p>
                {renderUnifiedTable(bankData)}
              </Tab.Pane>
            );
          })}
        </Tab.Content>
      </Container>
    </HospitalLayout>
  );
};

export default BankDeposit;
