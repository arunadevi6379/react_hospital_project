import React, { useState } from "react";
import axios from "axios";

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    Consultation_No: "",
    Admission_No: "",
    Patient_Name: "",
    Consultation_Date: new Date().toISOString().split("T")[0],
    Reference: "",
    Father_Name: "",
    Diagnosis: "",
    Machine_Size: "",
    Chest_Belt_Size: "",
    LS_Belt_Size: "",
    Patient_Date_of_Birth: "",
    Patient_Age: "",
    Communication_Address: "",
    Mobile_Number: "",
    Alternative_Number: "",
    Email_ID: "",
    Aadhar_Number: "",
    Smart_Card_Number: "",
    Disability_Card_Number: "",
    UDID_Card_Number: "",
    Physiotherapist_Name: "",
    Trainer_Name: "",
    Kattu_Person_Name: "",
    Monthly_Fees: "",
    Machine_Name: "",
    Size: "",
    Order_Date: "",
    Delivery_Date: "",
    Machine: "",
    Paid_Amount: "",
    Mode_of_Payment: "",
  });

  const [uploadImage, setUploadImage] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Auto age calculation
    if (name === "Patient_Date_of_Birth") {
      const today = new Date();
      const birthDate = new Date(value);
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      setFormData({ ...formData, [name]: value, Patient_Age: age });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle file
  const handleFileChange = (e) => {
    setUploadImage(e.target.files[0]);
  };

  // Submit
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const sendData = new FormData();
    for (let key in formData) {
      sendData.append(key, formData[key] || ""); // send empty string if null
    }
    if (uploadImage) sendData.append("Upload_Image", uploadImage);

    const response = await axios.post(
      "http://127.0.0.1:8000/api/patient",
      sendData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    console.log("Success:", response.data);

    // Show success message (optional)
    setSuccessMessage("Patient added successfully!");
    setErrorMessage("");

    // Redirect after 1 second
    setTimeout(() => {
      window.location.href = "/patient_Details"; // change to your route
    }, 1000);

  } catch (error) {
    console.log("Validation errors:", error.response.data);

    setErrorMessage(
      error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join(", ")
        : "Something went wrong!"
    );
    setSuccessMessage("");
  }
};

  return (
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb bg-light p-2">
          <li className="breadcrumb-item"><a href="#">Patient</a></li>
          <li className="breadcrumb-item active">Patient Form</li>
        </ol>
      </nav>

      <h1 className="text-center text-primary mb-4"><u>Admission Form</u></h1>

      <form onSubmit={handleSubmit} encType="multipart/form-data">

        {/* Personal Information */}
        <h4 className="mt-4 text-primary"><u>Personal Information</u></h4>
        <div className="row mt-3">
          {[
            { label: "Consultation No", name: "Consultation_No", type: "text" },
            { label: "Admission No", name: "Admission_No", type: "text" },
            { label: "Patient Name", name: "Patient_Name", type: "text" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type={f.type} className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Admission Date</b></label>
            <input type="date" className="form-control" name="Consultation_Date"
              value={formData.Consultation_Date} onChange={handleChange} />
          </div>

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Upload Image</b></label>
            <input type="file" className="form-control" onChange={handleFileChange} />
          </div>

          {[
            { label: "Reference", name: "Reference" },
            { label: "Father Name", name: "Father_Name" },
            { label: "Diagnosis", name: "Diagnosis" },
            { label: "Machine Size", name: "Machine_Size" },
            { label: "Chest Belt Size", name: "Chest_Belt_Size" },
            { label: "LS Belt Size", name: "LS_Belt_Size" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type="text" className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Date of Birth</b></label>
            <input type="date" className="form-control" name="Patient_Date_of_Birth"
              value={formData.Patient_Date_of_Birth} onChange={handleChange} />
          </div>

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Age</b></label>
            <input type="number" className="form-control" name="Patient_Age"
              value={formData.Patient_Age} readOnly />
          </div>

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Communication Address</b></label>
            <textarea className="form-control" name="Communication_Address"
              value={formData.Communication_Address} onChange={handleChange}></textarea>
          </div>

          {[
            { label: "Mobile Number", name: "Mobile_Number" },
            { label: "Alternative Number", name: "Alternative_Number" },
            { label: "Email ID", name: "Email_ID" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type="text" className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}
        </div>

        {/* Documents */}
        <h4 className="mt-4 text-primary"><u>Documents Required</u></h4>
        <div className="row mt-3">
          {[
            { label: "Aadhar Number", name: "Aadhar_Number" },
            { label: "Smart Card Number", name: "Smart_Card_Number" },
            { label: "Disability Card Number", name: "Disability_Card_Number" },
            { label: "UDID Card Number", name: "UDID_Card_Number" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type="text" className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}
        </div>

        {/* Treatment */}
        <h4 className="mt-4 text-primary"><u>Treatment Person Allocation</u></h4>
        <div className="row mt-3">
          {[
            { label: "Physiotherapist Name", name: "Physiotherapist_Name" },
            { label: "Trainer Name", name: "Trainer_Name" },
            { label: "Kattu Person Name", name: "Kattu_Person_Name" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type="text" className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}
        </div>

        {/* Monthly Fees */}
        <h4 className="mt-4 text-primary"><u>Monthly</u></h4>
        <div className="row mt-3">
          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Daily Fees</b></label>
            <input type="text" className="form-control" name="Monthly_Fees"
              value={formData.Monthly_Fees} onChange={handleChange} />
          </div>
        </div>

        {/* Machine */}
        <h4 className="mt-4 text-primary"><u>Machine</u></h4>
        <div className="row mt-3">
          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Machine Name</b></label>
            <select className="form-control" name="Machine_Name"
              value={formData.Machine_Name} onChange={handleChange}>
              <option value="">SELECT</option>
              <option value="afo_pending_amt">AFO Pending Amt</option>
              <option value="stick">Stick</option>
              <option value="file/belt">File/Belt</option>
              <option value="black_belt">Black Belt</option>
              <option value="u_arch(both)">U-Arch(both)</option>
              <option value="change_mica/paiting">Change MiCa/Paiting</option>
              <option value="upper_track">Upper Track</option>
              <option value="side_stand">Side Stand</option>
              <option value="jaising_belt">Jaising Belt</option>
              <option value="motter">Motter</option>
              <option value="rocket">Rocket</option>
              <option value="iconcalibar">Iconcalibar</option>
              <option value="a4">a4</option>
              <option value="calibar">Calibar</option>
              <option value="porsal">Porsal</option>
            </select>
          </div>

          {[
            { label: "Machine Size", name: "Size" },
            { label: "Order Date", name: "Order_Date", type: "date" },
            { label: "Delivery Date", name: "Delivery_Date", type: "date" },
            { label: "Machine Amount", name: "Machine" },
            { label: "Advance Amount", name: "Paid_Amount" },
          ].map((f, i) => (
            <div key={i} className="col-sm-6 col-md-3">
              <label className="form-label"><b>{f.label}</b></label>
              <input type={f.type || "text"} className="form-control" name={f.name}
                value={formData[f.name]} onChange={handleChange} />
            </div>
          ))}

          <div className="col-sm-6 col-md-3">
            <label className="form-label"><b>Mode of Payment</b></label>
            <select className="form-control" name="Mode_of_Payment"
              value={formData.Mode_of_Payment} onChange={handleChange}>
              <option value="">SELECT</option>
              <option value="City_Union">City Union</option>
              <option value="axis">AXIS Bank</option>
              <option value="cash">Cash</option>
              <option value="icici">ICICI Bank</option>
              <option value="karur vysya bank">Karur Vysya Bank</option>
              <option value="Equitas_small_finance">Equitas Small Finance</option>
              <option value="md">MD</option>
              <option value="indian">Indian Bank</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button className="btn btn-primary mt-3" type="submit">
          <i className="fas fa-paper-plane"></i> Submit
        </button>
      </form>

      {/* Messages */}
      {successMessage && <div className="alert alert-success mt-3">{successMessage}</div>}
      {errorMessage && <div className="alert alert-danger mt-3">{errorMessage}</div>}
    </div>
  );
};


export default AdmissionForm;
