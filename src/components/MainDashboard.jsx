import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Dashboard.css';
import HospitalLayout from './HospitalLayout';
export default function Dashboard() {
  const [d, setD] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/dashboard') 
      .then(res => setD(res.data))
      .catch(console.error);
  }, []);

  if (!d) return null;

  return (
    <HospitalLayout>
    <div className="main-content">
      <div className="container">
        <header className="header d-flex align-items-center mb-5 p-3 bg-primary shadow-sm rounded">
          <img src="assets/images/fav.png" alt="Logo" className="me-3" style={{width:50,height:50}} />
          <div>
            <h4 className="m-0 text-white">DR.MYOPATHY</h4>
            <h2 className="m-0 text-white">Institute of Cerebral Palsy & Muscular Dystrophy Center</h2>
          </div>
        </header>

        <center>
          <div className={d.msg_alert ? 'blinking' : 'hidden'}>
            <h3 className="m-0">{d.msg_alert}</h3>
          </div>
        </center>

        <div className="container">
          <div className="row row-cols-6 g-4">

            {/* Helper function to wrap cards */}
            {[
              {
                img: "assets/icons/consultation.gif",
                title: "Consulting",
                value: d.consultant_count,
                link: "consultation_details",
                badge: null
              },
              {
                img: "assets/icons/monthly_payment.jpeg",
                title: "Monthly Payment",
                value: `${d.monthly_paid_count}/${d.patient_count_monthly_total}`,
                link: "patient_income",
                badge: d.monthly_pending_badge
              },
              {
                img: "assets/icons/vendor.png",
                title: "Vendors",
                value: d.vendor_distinct_count,
                link: "vendor_details",
                badge: null
              },
              {
                img: "assets/icons/rooms.gif",
                title: "Total Rooms",
                value: `${d.rooms_booked}/${d.rooms_total}`,
                link: "room_details",
                badge: null
              },
              {
                img: "assets/icons/staff.gif",
                title: "Staff",
                value: d.staff_total,
                link: "staff_details",
                badge: null
              },
              {
                img: "assets/icons/machine_payment.gif",
                title: "Machine Payment",
                value: `${d.machine_paid_count}/${d.machine_total_patients}`,
                link: "machine",
                badge: d.machine_pending_badge
              },
              {
                img: "assets/icons/expense.gif",
                title: "Expense",
                value: `Rs. ${Number(d.expense_vendor_total).toLocaleString()}`,
                link: "expense",
                badge: null
              },
              {
                img: "assets/icons/room_expense.jpeg",
                title: "Room Payment",
                value: `${d.room_paid_count} / ${d.room_total_count}`,
                link: "room_income",
                badge: d.room_total_count - d.room_paid_count > 0 ? (d.room_total_count - d.room_paid_count) : null
              },
              {
                img: "assets/icons/daybook.gif",
                title: "DayBook",
                value: "",
                link: "daybook",
                badge: null
              },
              {
                img: "assets/icons/balance_sheet.png",
                title: "Balance Sheet",
                value: "",
                link: "balancesheet_final",
                badge: null
              },
              { img: "assets/icons/icici.png", title: "ICICI Bank", value: `Rs. ${Number(d.icici_total).toLocaleString()}`, link: "icici" },
              { img: "assets/icons/indian_bank.png", title: "INDIAN Bank", value: `Rs. ${Number(d.indian_total).toLocaleString()}`, link: "indian" },
              { img: "assets/axis.png", title: "AXIS Bank", value: `Rs. ${Number(d.axis_total).toLocaleString()}`, link: "axis" },
              { img: "assets/Karur.webp", title: "KARNATAKA Bank", value: `Rs. ${Number(d.karnataka_total).toLocaleString()}`, link: "karnataka" },
              { img: "assets/esf.png", title: "Equitas Small Finance", value: `Rs. ${Number(d.equitas_total).toLocaleString()}`, link: "equitas" },
              { img: "assets/cub.png", title: "City Union Bank", value: `Rs. ${Number(d.cub_total).toLocaleString()}`, link: "city_union" },
              { img: "assets/icons/md.gif", title: "MD Expense", value: `Rs. ${Number(d.md_expense).toLocaleString()}`, link: "md" },
              { img: null, title: "Cheque Books", value: "", link: "cheque_details", iconClass: "bi bi-journal-text" },
              {
               
  img: null,
  title: "Welding Bill/Plywood Bill",
  value: `${d.vendor_total - d.vendor_pending_badge} / ${d.vendor_total}`,
  link: "machinebill",
  iconClass: "fa-solid fa-briefcase text-success",
  badge: d.vendor_pending_badge > 0 ? d.vendor_pending_badge : null
},

              { img: "/image.png", title: "Withdraw/Deposit", value: "", link: "withdraw_deposit" },
              { img: null, title: "Fitting/Accessories of Machine", value: "", link: "fitting_details", iconClass: "fas fa-cogs" },
              { img: null, title: `Admission - ${d.admission_count} / Discharge - ${d.discharge_count}`, value: "", link: "admission-discharge", iconClass: "fas fa-hospital text-primary" },
              { img: null, title: "Cash In Hand", value: `Rs. ${Number(d.cash_in_hand).toLocaleString()}`, link: "cash", iconClass: "fas fa-money-bill-wave text-success" },
              { img: null, title: "Total Amount", value: `Rs. ${Number(d.total_paid_amount).toLocaleString()}`, link: "current_paid_details", iconClass: "fas fa-wallet text-primary" },
              { img: null, title: "Pending Amount", value: `Rs. ${Number(d.total_pending_amount).toLocaleString()}`, link: "current_pending_details", iconClass: "fas fa-hourglass-half text-warning" }
            ].map((item, i) => (
              <div className="col" key={i}>
                <div className="card text-center shadow-sm h-100 d-flex flex-column position-relative">
                  {item.badge && <div className="notification-badge">{item.badge}</div>}
                  <div className="card-body flex-grow-1 d-flex flex-column justify-content-center">
                    {item.img ? (
                      <img src={item.img} className="img-fluid" alt="" style={{maxHeight:60, objectFit:'contain'}} />
                    ) : (
                      <i className={`${item.iconClass} fa-3x mb-2`}></i>
                    )}
                    {item.value && <p className="m-0">{item.value}</p>}
                    <h5 className="mt-2">{item.title}</h5>
                    <a href={item.link} className="stretched-link" />
                  </div>
                </div>
              </div>
            ))}

          </div>{/* row */}
        </div>{/* container */}
      </div>
    </div>
    </HospitalLayout>
  );
}
