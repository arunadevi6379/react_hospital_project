import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import HospitalLayout from './HospitalLayout';

const VendorProfile = () => {
  const { bill_no } = useParams();

  const [vendor, setVendor] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/vendor-view/${bill_no}`)
      .then(res => {
        if (res.data.success) {
          setVendor(res.data.vendor);
          setItems(res.data.items);
        } else {
          setError('Vendor not found');
        }
      })
      .catch(() => setError('Error fetching vendor details'));
  }, [bill_no]);

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!vendor) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <HospitalLayout>
      <div className="container my-5">
        <h3 className="text-center mb-4">Vendor Profile</h3>

       <div className="row mb-4">
  <div className="col-md-4">
    <strong>Vendor Name:</strong> {vendor.vendor_name}
  </div>
  <div className="col-md-4">
    <strong>Bill No:</strong> {vendor.bill_no}
  </div>
  <div className="col-md-4">
    <strong>Mobile:</strong> {vendor.mobile_number}
  </div>
</div>

<div className="row mb-4">
  <div className="col-md-4">
    <strong>Order Date:</strong> {vendor.order_date}
  </div>
</div>



        <h5 className="mt-4">Item Details</h5>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Machine</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
        <tbody>
  {items.map((item, index) => {
    console.log("Item:", item);
    const total = parseFloat(item.price) * parseInt(item.quantity);
    return (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{item.machine}</td>
        <td>{item.quantity}</td>
        <td>{item.price}</td>
        <td>{total}</td>
      </tr>
    );
  })}
</tbody>



        </table>
      </div>
    </HospitalLayout>
  );
};

export default VendorProfile;
