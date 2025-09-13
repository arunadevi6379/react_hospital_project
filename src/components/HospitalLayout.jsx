
import React from 'react';

const HospitalLayout = ({ children }) => {
  return (
    <div className="d-flex flex-column" style={{ height: '100vh', overflow: 'hidden' }}>
   
      <header className="d-flex justify-content-between align-items-center p-3 bg-white border-bottom shadow-sm">
        <button
          className="btn btn-outline-primary"
          data-bs-toggle="offcanvas"
          data-bs-target="#nav-bar"
        >
          <i className="bi bi-list"></i>
        </button>
        <div className="text-center w-100">
          <img
            src="/assets/image.png"
            alt="Logo"
            className="d-block mx-auto"
            style={{ height: '50px' }}
          />
          <h4 className="m-0">
            <span className="text-primary">MYOPATHY</span>{' '}
            <span className="text-success">KAPPAGAM</span>
          </h4>
          <p className="h6 m-0 text-muted">
            Institute of Cerebral Palsy & Muscular Dystrophy Center - Veeravanallur
          </p>
        </div>

        <div></div>
      </header>
      <div
        className="offcanvas offcanvas-start bg-white"
        tabIndex="-1"
        id="nav-bar"
        style={{ width: '250px' }}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">Menu</h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <nav className="nav flex-column">
            {navItems.map((item, index) => (
              <a key={index} href={item.href} className="nav-link text-dark mb-2 d-flex align-items-center">
                <i className={`bi ${item.icon} d-none d-lg-inline`}></i>
                <span className="ms-lg-2">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
      <main style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        
        <marquee className="text-danger mb-3">
          <h3 className="m-0">Kindly Update The Income & Expenditure Amount Within 10 Minutes</h3>
        </marquee>

        {children}
      </main>
    </div>
  );
};

const navItems = [
  { href: '/main_dashboard', icon: 'bi-house', label: "Dashboard" },
  { href: '/consultation_details', icon: 'bi-person', label: "Consultation" },
  { href: '/patient_details', icon: 'bi-people', label: "Patient's" },
  { href: '/vendor_details', icon: 'bi-building', label: "Vendors" },
  { href: '/room_details', icon: 'bi-hospital', label: "Rooms" },
  { href: '/staff_details', icon: 'bi-people-fill', label: "Staff's" },
  { href: '/expense', icon: 'bi-cash', label: "Expense" },
  { href: '/cheque_details', icon: 'bi-file-earmark-check', label: "Cheque Books" },
  { href: '/patient_income', icon: 'bi-wallet2', label: "Patient Income" },
  { href: '/machine', icon: 'bi-wallet2', label: "Machine Income" },
  { href: '/reminder_monthly', icon: 'bi-bell', label: "Reminder's" },
  { href: '/daybook', icon: 'bi-book', label: "DayBook" },
  { href: '/balancesheet_final', icon: 'bi-bar-chart', label: "Balance Sheet" }
];

export default HospitalLayout;
