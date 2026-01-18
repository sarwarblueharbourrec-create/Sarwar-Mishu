
export type Language = 'en' | 'bn';

export type EmploymentType = 'Permanent' | 'Contract' | 'Probation';
export type EmployeeStatus = 'Active' | 'Inactive';

export interface Employee {
  id: string;
  fullName: string;
  joinDate: string;
  designation: string;
  department: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  contact: {
    mobile: string;
    email: string;
    emergency: string;
  };
  salary: {
    basic: number;
    houseRent: number;
    medical: number;
    conveyance: number;
    others: number;
  };
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Leave' | 'Holiday' | 'Late' | 'Early Leave' | 'Overtime';

export interface AttendanceRecord {
  employeeId: string;
  date: string;
  inTime: string;
  outTime: string;
  status: AttendanceStatus;
  manualEdit?: boolean;
}

export type LeaveType = 'Casual' | 'Sick' | 'Earned' | 'Unpaid';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

export interface CompanyRules {
  officeStart: string; // "09:00"
  officeEnd: string;   // "18:00"
  breakHours: number;  // 1
  workingHoursGoal: number; // 8
  lateTolerance: number; // 15 mins
  isFlexiEnabled: boolean;
  flexiStart: string; // "08:00"
  flexiEnd: string;   // "11:00"
}

export interface PayrollSummary {
  employeeId: string;
  monthYear: string; // "2023-10"
  grossSalary: number;
  deductions: number;
  overtimePay: number;
  netPayable: number;
}
