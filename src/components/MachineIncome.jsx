import React, { useEffect, useState } from "react";
import axios from "axios";
import $ from "jquery";
import "datatables.net";
import "bootstrap/dist/css/bootstrap.min.css";
import HospitalLayout from './HospitalLayout'; 
const MachineIncome = () => {
  const [patients, setPatients] = useState([]);
  const [totals, setTotals] = useState({
    machine: 0,
    advance: 0,
    paid: 0,
    balance: 0,
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    if (patients.length) {
      $("#machineTable").DataTable({ destroy: true, pageLength: 10 });
    }
  }, [patients]);

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/machine-income");
      setPatients(res.data);
      calculateTotals(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const calculateTotals = (data) => {
    const totalsObj = data.reduce(
      (acc, p) => {
        acc.machine += p.machine || 0;
        acc.advance += p.paid_advance || 0;
        acc.paid += p.paid_amount || 0;
        acc.balance += p.balance || 0;
        return acc;
      },
      { machine: 0, advance: 0, paid: 0, balance: 0 }
    );
    setTotals(totalsObj);
  };

  return (
    <HospitalLayout>
    <div className="container mt-5">
      <h4 className="text-center bg-primary mb-4 text-white p-2">
        MACHINE INCOME
      </h4>

      <div className="table-responsive">
        <table id="machineTable" className="table table-bordered text-center">
          <thead style={{ background: "green", color: "#fff" }}>
            <tr>
              <th>ID No</th>
              <th>Name</th>
              <th>Actual Amount (₹)</th>
              <th>Advance Amount</th>
              <th>Paid On</th>
              <th>Paid Mode</th>
              <th>Paid Amount</th>
              <th>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, idx) => (
              <tr key={idx}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>
                  {p.machine.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
                <td>
                  {p.paid_advance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
                <td>{p.consultation_date}</td>
                <td>{p.mode_of_payment}</td>
                <td>
                  {p.paid_amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
                <td>
                  {p.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </td>
                <td>
                  <span
                    className={`btn btn-sm ${
                      p.status === "Paid" ? "btn-success" : "btn-danger"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th></th>
              <th>Total</th>
              <th>Rs. {totals.machine.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th>Rs. {totals.advance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th></th>
              <th></th>
              <th>Rs. {totals.paid.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th>Rs. {totals.balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</th>
              <th></th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
    </HospitalLayout>
  );
};

export default MachineIncome;
