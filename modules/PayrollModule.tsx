
import React from 'react';
import { useApp } from '../store';
import { translations } from '../translations';
import { getGrossSalary, calculateSalaryDeduction } from '../utils/calculations';
import { FileText, Download, Printer, ChevronRight } from 'lucide-react';

const PayrollModule: React.FC = () => {
  const { lang, employees } = useApp();
  const t = translations[lang];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Monthly Salary Sheet</h3>
          <p className="text-sm text-gray-500">Period: October 2023</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50 font-medium">
            <Printer size={18} />
            <span>Print All</span>
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-shadow shadow-md">
            Process Payroll
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Earnings</th>
                <th className="px-6 py-4">Deductions</th>
                <th className="px-6 py-4">Overtime</th>
                <th className="px-6 py-4">Net Payable</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {employees.map((emp) => {
                const gross = getGrossSalary(emp.salary);
                const deduction = calculateSalaryDeduction(gross, 1); // Mock 1 absent day
                const overtime = 500; // Mock overtime
                const net = gross - deduction + overtime;

                return (
                  <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{emp.fullName}</p>
                        <p className="text-xs text-gray-500">ID: {emp.id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="font-medium">৳{gross.toLocaleString()}</p>
                        <p className="text-xs text-gray-400">Basic: ৳{emp.salary.basic}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-red-600 font-medium">- ৳{deduction.toFixed(0)}</div>
                      <p className="text-xs text-gray-400">1 Absent</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-green-600 font-medium">+ ৳{overtime}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-lg font-bold text-blue-700">৳{net.toFixed(0)}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm font-bold bg-blue-50 px-3 py-1 rounded-full">
                        <FileText size={14} />
                        <span>Payslip</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border">
          <h4 className="font-bold mb-4">Quick Insights</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Total Disbursement</span>
              <span className="font-bold">৳ 94,500</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Average Salary</span>
              <span className="font-bold">৳ 47,250</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Total Deductions</span>
              <span className="font-bold text-red-500">৳ 2,450</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollModule;
