
import { CompanyRules, Employee } from '../types';

export const calculateMinutes = (timeStr: string): number => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

export const calculateTimeDiff = (start: string, end: string): number => {
  if (!start || !end) return 0;
  return Math.max(0, calculateMinutes(end) - calculateMinutes(start));
};

export const calculateWorkingHours = (inTime: string, outTime: string, rules: CompanyRules) => {
  const totalMinutes = calculateTimeDiff(inTime, outTime);
  const workingMinutes = Math.max(0, totalMinutes - (rules.breakHours * 60));
  const hours = workingMinutes / 60;
  
  const goalMinutes = rules.workingHoursGoal * 60;
  const overtime = Math.max(0, workingMinutes - goalMinutes) / 60;
  const short = Math.max(0, goalMinutes - workingMinutes) / 60;

  // Flexi Logic
  let isLate = false;
  const inMin = calculateMinutes(inTime);
  if (rules.isFlexiEnabled) {
    const flexiEndMin = calculateMinutes(rules.flexiEnd);
    if (inMin > flexiEndMin + rules.lateTolerance) {
      isLate = true;
    }
  } else {
    const officeStartMin = calculateMinutes(rules.officeStart);
    if (inMin > officeStartMin + rules.lateTolerance) {
      isLate = true;
    }
  }

  return {
    actualHours: hours.toFixed(2),
    overtimeHours: overtime.toFixed(2),
    shortHours: short.toFixed(2),
    isLate
  };
};

export const getGrossSalary = (salary: Employee['salary']) => {
  return salary.basic + salary.houseRent + salary.medical + salary.conveyance + salary.others;
};

export const calculateSalaryDeduction = (gross: number, absentDays: number, totalWorkingDays: number = 22) => {
  const perDay = gross / totalWorkingDays;
  return perDay * absentDays;
};
