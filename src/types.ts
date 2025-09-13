// src/types.ts
export type Summary = {
  activePatientCount: number;
  consultantCountMonth: number;
  expenseSumMonth: number;
  vendorSumMonth: number;
  vendorCountDistinctBills: number;
  roomsBooked: number;
  totalRooms: number;
  admissionsMonth: number;
  dischargesMonth: number;
  staffCount: number;
  mdExpenseMonth: number;
  monthAlertMessage: string | null;
};

export type BankTotals = {
  mode: string;
  patient: number; consult: number; room: number;
  vendor: number; expense: number; withdraw: number; deposit: number; fitting: number;
  total: number;
};

export type MonthlyReminder = {
  pendingList: {
    Admission_No: string;
    Patient_Name: string;
    Consultation_Date: string;
    expected: number;
    paid: number;
    less: number;
    remaining: number;
    status: string;
  }[];
  totals: { actual: number; paid: number; less: number; balance: number; };
};

export type VendorReminder = {
  totalVendors: number;
  pendingCount: number;
  pendingBills: { Bill_No: string; expected: number; paid: number; remaining: number; status: string; }[];
};
