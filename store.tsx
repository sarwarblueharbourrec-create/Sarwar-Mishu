
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Employee, AttendanceRecord, LeaveRequest, CompanyRules, Language } from './types';

interface AppState {
  employees: Employee[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  rules: CompanyRules;
  lang: Language;
  setLang: (lang: Language) => void;
  addEmployee: (emp: Employee) => void;
  updateAttendance: (record: AttendanceRecord) => void;
  updateLeave: (id: string, status: 'Approved' | 'Rejected') => void;
  setRules: (rules: CompanyRules) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const initialEmployees: Employee[] = [
  {
    id: "EMP-001",
    fullName: "Rahat Khan",
    joinDate: "2022-01-15",
    designation: "Software Engineer",
    department: "IT",
    employmentType: "Permanent",
    status: "Active",
    contact: { mobile: "01700000000", email: "rahat@company.com", emergency: "01800000000" },
    salary: { basic: 40000, houseRent: 15000, medical: 5000, conveyance: 2000, others: 3000 }
  },
  {
    id: "EMP-002",
    fullName: "Moushumi Akter",
    joinDate: "2021-06-20",
    designation: "HR Manager",
    department: "HR",
    employmentType: "Permanent",
    status: "Active",
    contact: { mobile: "01900000000", email: "moushumi@company.com", emergency: "01500000000" },
    salary: { basic: 50000, houseRent: 20000, medical: 5000, conveyance: 2000, others: 5000 }
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [lang, setLang] = useState<Language>('en');
  const [rules, setRules] = useState<CompanyRules>({
    officeStart: "09:00",
    officeEnd: "18:00",
    breakHours: 1,
    workingHoursGoal: 8,
    lateTolerance: 15,
    isFlexiEnabled: false,
    flexiStart: "08:00",
    flexiEnd: "10:30"
  });

  const addEmployee = (emp: Employee) => setEmployees([...employees, emp]);
  
  const updateAttendance = (record: AttendanceRecord) => {
    setAttendance(prev => {
      const idx = prev.findIndex(a => a.employeeId === record.employeeId && a.date === record.date);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = record;
        return next;
      }
      return [...prev, record];
    });
  };

  const updateLeave = (id: string, status: 'Approved' | 'Rejected') => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const updateRules = (newRules: CompanyRules) => setRules(newRules);

  return (
    <AppContext.Provider value={{
      employees, attendance, leaves, rules, lang, setLang,
      addEmployee, updateAttendance, updateLeave, setRules: updateRules
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
