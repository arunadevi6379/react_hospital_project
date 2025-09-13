import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "react-bootstrap";
import 'datatables.net-dt/css/dataTables.dataTables.css';
import $ from "jquery";
import "datatables.net";
import HospitalLayout from './HospitalLayout'; 

const VendorReminder = () => {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/vendor-reminders")
      .then((res) => {
        setVendors(res.data.vendors);

        // Initialize DataTable
        setTimeout(() => {
          $("#vendorTable").DataTable();
        }, 100);
      })
      .catch(err => console.log(err));
  }, []);

  // Calculate totals dynamically
  const totals = vendors.reduce(
    (acc, vendor) => {
      if (vendor.remaining_amount > 0) {
        acc.totalVendorPayment += vendor.total_payment;
        acc.totalPaid += vendor.total_paid;
        acc.totalBalance += vendor.remaining_amount;
      }
      return acc;
    },
    { totalVendorPayment: 0, totalPaid: 0, totalBalance: 0 }
  );

  return (
    <HospitalLayout>
      <div className="container mt-4">
        <h2 className="text-center text-danger mb-4">Reminder Details</h2>

        <div className="row justify-content-center mb-4">
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="reminder_monthly" className="btn btn-danger w-100">
              <i className="fas fa-procedures"></i> Patient
            </a>
          </div>
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="machine_reminder" className="btn btn-primary w-100">
              <i className="fas fa-cogs"></i> Machine
            </a>
          </div>
          <div className="col-md-2 col-sm-6 mb-2">
            <a href="vendor_reminder" className="btn btn-success w-100">
              <i className="fas fa-users"></i> Vendor
            </a>
          </div>
        </div>

        <Table id="vendorTable" striped bordered hover responsive>
          <thead style={{ background: "green", color: "#fff" }}>
            <tr className="text-center">
              <th>S.No</th>
              <th>Order Date</th>
              <th>Bill No</th>
              <th>Vendor Name</th>
              <th>Machine</th>
              <th>Quantity</th>
              <th>Vendor Payment</th>
              <th>Amount Paid</th>
              <th>Remaining Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor, index) => {
              if (vendor.remaining_amount > 0) {
                return (
                  <tr key={vendor.id} className="text-center">
                    <td>{index + 1}</td>
                    <td>{new Date(vendor.order_date).toLocaleDateString("en-GB")}</td>
                    <td>{vendor.bill_no}</td>
                    <td>{vendor.vendor_name}</td>
                    <td>{vendor.machine}</td>
                    <td>{vendor.quantity}</td>
                    <td>{parseFloat(vendor.total_payment).toFixed(2)}</td>
                    <td>{parseFloat(vendor.total_paid).toFixed(2)}</td>
                    <td>{parseFloat(vendor.remaining_amount).toFixed(2)}</td>
                    <td>
                      <span className={`badge ${vendor.remaining_amount > 0 ? 'bg-danger' : 'bg-success'} p-2`}>
                        {vendor.remaining_amount > 0 ? 'Pending' : 'Paid'}
                      </span>
                    </td>
                  </tr>
                );
              }
              return null;
            })}
          </tbody>
          <tfoot>
            <tr className="text-center">
              <td></td>
              <td></td>
              <td>Total</td>
              <td></td>
              <td></td>
              <td></td>
              <td>Rs.{totals.totalVendorPayment.toFixed(2)}</td>
              <td>Rs.{totals.totalPaid.toFixed(2)}</td>
              <td>Rs.{totals.totalBalance.toFixed(2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </Table>
      </div>
    </HospitalLayout>
  );
};

export default VendorReminder;
