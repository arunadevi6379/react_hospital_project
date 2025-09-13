import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import HospitalLayout from "./HospitalLayout";

const FinanceSummary = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/finance/summary")
      .then((res) => {
        setData(res.data || {});
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Error fetching data");
        setLoading(false);
      });
  }, []);

  const formatNumber = (value) => {
    if (value === null || value === undefined || isNaN(value)) return "0.00";
    return Number(value).toFixed(2);
  };

  if (loading) return <div>Loading finance summary...</div>;
  if (error) return <div>Error: {error}</div>;

  const incomeTotal = Number(data.income_total) || 0;
  const expenseTotal = Number(data.expense_total) || 0;
  const netBalance = incomeTotal - expenseTotal;

  return (
    <HospitalLayout>
      <div className="main-content">
        <div className="container mt-4">
          <h2 className="text-center text-primary">Finance Summary</h2>
          <div className="table-container">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>INCOME</th>
                  <th>Amount</th>
                  <th>EXPENSES</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Consultation Fees</td>
                  <td>{formatNumber(data.consultation_total)}</td>
                  <td>Salary</td>
                  <td>{formatNumber(data.salary_total)}</td>
                </tr>
                <tr>
                  <td>Machine Income</td>
                  <td>{formatNumber(data.machine_advance)}</td>
                  <td>Machine Materials</td>
                  <td>{formatNumber(data.machine_material_total)}</td>
                </tr>
                <tr>
                  <td>Previous Month Inpatient</td>
                  <td>{formatNumber(data.total_inpatient_previous)}</td>
                  <td>Vendor Payment</td>
                  <td>{formatNumber(data.vendor_total)}</td>
                </tr>
                <tr>
                  <td>Previous Month Outpatient</td>
                  <td>{formatNumber(data.total_outpatient_previous)}</td>
                  <td>Office Expenses</td>
                  <td>{formatNumber(data.office_total)}</td>
                </tr>
                <tr>
                  <td>Current Month Inpatient</td>
                  <td>{formatNumber(data.total_inpatient_current)}</td>
                  <td>Salary Advance</td>
                  <td>{formatNumber(data.salary_advance_total)}</td>
                </tr>
                <tr>
                  <td>Current Month Outpatient</td>
                  <td>{formatNumber(data.total_outpatient_current)}</td>
                  <td>Other Branch Expenses</td>
                  <td>{formatNumber(data.other_branch_total)}</td>
                </tr>
                <tr>
                  <td>Fitting of Machine</td>
                  <td>{formatNumber(data.fitting_of_machine)}</td>
                  <td>Admin Expenses</td>
                  <td>{formatNumber(data.admin_total)}</td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td>MD Expenses</td>
                  <td>{formatNumber(data.md_total)}</td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td>Indian Bank Deposit</td>
                  <td>{formatNumber(data.total_indian)}</td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td>ICICI Bank Deposit</td>
                  <td>{formatNumber(data.total_icici)}</td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td>Cash to MD</td>
                  <td>{formatNumber(data.total_md)}</td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td>Cash in Hand</td>
                  <td>{formatNumber(data.total_cash)}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th>Total Income</th>
                  <th>{formatNumber(incomeTotal)}</th>
                  <th>Total Expenses</th>
                  <th>{formatNumber(expenseTotal)}</th>
                </tr>
                <tr>
                  <td colSpan="2" className="text-right">
                    Net Balance:
                  </td>
                  <td colSpan="2" className="text-left">
                    Rs. {formatNumber(netBalance)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </HospitalLayout>
  );
};

export default FinanceSummary;
