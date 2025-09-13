// src/components/HospitalHeader.js
import React from 'react';
import HospitalLayout from './HospitalLayout'; 
const HospitalHeader = () => {
  return (
    <header style={{ backgroundColor: '#003366', color: 'white', padding: '20px', textAlign: 'center' }}>
      <div>
        <h1 style={{ margin: 0 }}>🧑‍⚕️ MYOPATHY KAPPAGAM</h1>
        <p style={{ margin: '5px 0 0', fontStyle: 'italic', fontSize: '18px' }}>
          Institute of Cerebral Palsy & Muscular Dystrophy Center - Veeravanallur
        </p>
      </div>
      <nav style={{ marginTop: '15px' }}>
        <a href="/" style={linkStyle}>Home</a>
        <a href="/daybook" style={linkStyle}>Day Book</a>
        <a href="/balance" style={linkStyle}>Balance Sheet</a>
        <a href="/logout" style={linkStyle}>Logout</a>
      </nav>
    </header>
  );
};

const linkStyle = {
  color: 'white',
  margin: '0 10px',
  textDecoration: 'none',
  fontWeight: 'bold'
};

export default HospitalHeader;
