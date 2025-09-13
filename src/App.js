import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Routes, Route } from 'react-router-dom';
import ConsultationList from './components/ConsultationList';
import ConsultationForm from './components/ConsultationForm';
import AdmissionDischargePage from './components/AdmissionDischargePage';
import AddDischargeForm from './components/AddDischargeForm';
import PatientForm from './components/PatientForm';
import PatientDetails from './components/PatientDetails';
import VendorDetails from './components/VendorDetails';
import VendorForm from './components/VendorForm';
import RoomDetails from './components/RoomDetails';
import RoomView from './components/RoomView';
import RoomDetailsForm from './components/RoomDetailsForm';
import WaitingRoomDetails from './components/WaitingRoomDetails';
import StaffDetails from './components/StaffDetails';
import StaffForm from './components/StaffForm';
import ResignationStaff from './components/ResignationStaff';
import Expense from './components/Expense';
import ExpenseForm from './components/ExpenseForm';
import PreviousMonthBalance from './components/PreviousMonthBalance';
import MainExpense from './components/MainExpense';
import Md from './components/Md';
import ChequeDetails from './components/ChequeDetails';
import ChequeForm from './components/ChequeForm';
import ChequeFormUpdate from'./components/ChequeFormUpdate';
import PatientIncome from './components/PatientIncome';
import MachineIncome from './components/MachineIncome';
import ReminderList from './components/ReminderList';
import VendorReminder from './components/VendorReminder';
import MachineReminder from './components/MachineReminder';
import Daybook from './components/Daybook';
import BalanceSheet from './components/BalanceSheet';
import HospitalHeader from './components/HospitalHeader';
import HospitalLayout from './components/HospitalLayout';
import BankDeposit from './components/BankDeposit';
import IpopIncome from './components/IpopIncome';
import MainDashboard from './components/MainDashboard';
import RoomIncome from './components/RoomIncome';
import Icici from './components/Icici';
import Indian from './components/Indian';
import Axis from './components/Axis';
import Karnataka from './components/Karnataka';
import Equitas from './components/Equitas';
import CityUnion from './components/CityUnion';
import Cash from './components/Cash';
import MachineBill from './components/MachineBill';
import TotalAmount from './components/TotalAmount';
import PendingAmount from './components/PendingAmount';
import FittingDetails from './components/FittingDetails';
import WithdrawDeposit from './components/WithdrawDeposit';
import WithdrawDepositForm from './components/WithdrawDepositForm';
import FittingForm from './components/FittingForm';
import ConsultantProfile from './components/ConsultantProfile';
import ConsultatorPayment from './components/ConsultatorPayment';
import PatientProfile from './components/PatientProfile';
import PatientPayment from './components/PatientPayment';
import VendorProfile from './components/VendorProfile';
import VendorPayment from './components/VendorPayment';
import PatientPaymentVoucher from './components/PatientPaymentVoucher';
import StaffProfile from './components/StaffProfile';
import WaitingRoomForm from './components/WaitingRoomForm';
import RoomAddForm2 from './components/RoomAddForm2';
//import TotalAmount from './components/TotalAmount';
function App() {
  return (
    <Routes>
      <Route path="/consultation_details" element={<ConsultationList />} />
      <Route path="/add-consultation" element={<ConsultationForm />} />
      <Route path="/admission-discharge" element={<AdmissionDischargePage />} />
      <Route path="/add-discharge" element={<AddDischargeForm />} />
      <Route path="/add-patient" element={<PatientForm />} />
      <Route path="/patient_details" element={<PatientDetails />} /> 
      <Route path="/vendor_details" element={<VendorDetails />} />
      <Route path="/vendor_add_form" element={<VendorForm />} />
      <Route path="/room_details" element={<RoomDetails />} />
      <Route path="/room_add_form_2" element={<RoomAddForm2 />} /> 
      <Route path="/room_view/:Room_No" element={<RoomView />} />
      <Route path="/room_add_form" element={<RoomDetailsForm />} />
      <Route path="/waiting_room_details" element={<WaitingRoomDetails />} />
      <Route path="/staff_details" element={<StaffDetails />} />
      <Route path="/add-staff" element={<StaffForm />} />
      <Route path="/resignation-staff" element={<ResignationStaff />} />
      <Route path="/expense" element={<Expense />} />
      <Route path="/expense_form" element={<ExpenseForm />} />
      <Route path="/previous_month_balance" element={<PreviousMonthBalance />} />
      <Route path="/main_expense" element={<MainExpense />} />
      <Route path="/md" element={<Md />} />
      <Route path="/cheque_details" element={<ChequeDetails />} />
      <Route path="/cheque_form" element={<ChequeForm />} />
      <Route path="/cheque_edit/:chequeId" element={<ChequeFormUpdate />} />
      <Route path="/patient_income" element={<PatientIncome />} />
      <Route path="/machine" element={<MachineIncome />} />
      <Route path="/reminder_monthly" element={<ReminderList />} />
      <Route path="/vendor_reminder" element={<VendorReminder />} />
      <Route path="/machine_reminder" element={<MachineReminder />} />
      <Route path="/daybook" element={<Daybook />} />
      <Route path="/balancesheet_final" element={<BalanceSheet />} />
      <Route path="/hospital_header" element={<HospitalHeader />} />
      <Route path="/hospital_layout" element={<HospitalLayout />} />
      <Route path="/ip_op_income" element={<IpopIncome />} />
      <Route path="/bank_deposit" element={<BankDeposit />} />
      <Route path="/main_dashboard" element={<MainDashboard />} />
      <Route path="/room_income" element={<RoomIncome />} />
      <Route path="/icici" element={<Icici />} />
      <Route path="/indian" element={<Indian />} />
      <Route path="/axis" element={<Axis />} />
      <Route path="/karnataka" element={<Karnataka />} />
      <Route path="/equitas" element={<Equitas />} />
      <Route path="/city_union" element={<CityUnion />} /> 
      <Route path="/cash" element={<Cash />} />
      <Route path="/machinebill" element={<MachineBill />} />
      <Route path="/fitting_details" element={<FittingDetails />} />
      <Route path="/total_amount" element={<TotalAmount />} />
      <Route path="/pending_amount" element={<PendingAmount />} />
      <Route path="/withdraw_deposit" element={<WithdrawDeposit />} />
      <Route path="/withdraw_deposit_form" element={<WithdrawDepositForm />} />
      <Route path="/fitting_form" element={<FittingForm />} />
      <Route path="/consultant-profile/:id" element={<ConsultantProfile />} />
      <Route path="/consultator_payment/:id" element={<ConsultatorPayment />} />
      <Route path ="/patient_profile/:id" element={<PatientProfile />} />
      <Route path="/Patient_payment/:id" element={<PatientPayment />} />
      <Route path="/vendor_profile/:bill_no" element={<VendorProfile />} />
      <Route path="/vendor_payment/:bill_no" element={<VendorPayment />} />
      <Route path="/patient_payment_voucher/:id" element={<PatientPaymentVoucher />} />
      <Route path="/staff_profile/:id" element={<StaffProfile />} />
      <Route path="/waiting-room-form" element={<WaitingRoomForm />} />
      <Route path="/current_paid_details" element={<TotalAmount />} />
      <Route path="/current_pending_details" element={<PendingAmount />} />
    </Routes>
  );
}
export default App;
