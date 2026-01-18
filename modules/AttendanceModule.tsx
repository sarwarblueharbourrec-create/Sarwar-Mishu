
import React, { useState } from 'react';
import { useApp } from '../store';
import { translations } from '../translations';
import { calculateWorkingHours } from '../utils/calculations';
import { Clock, Download, Calendar as CalendarIcon, Check, X, Zap } from 'lucide-react';

const AttendanceModule: React.FC = () => {
  const { lang, employees, rules, updateAttendance } = useApp();
  const t = translations[lang];
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Mock data generator for current date view
  const attendanceRows = employees.map(emp => {
    return {
      id: emp.id,
      name: emp.fullName,
      inTime: "09:45",
      outTime: "18:45",
      status: "Present" as const
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="date" 
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border text-sm shadow-sm">
            <Clock size={16} className="text-gray-400" />
            <span className="font-medium text-gray-600">
              {rules.isFlexiEnabled 
                ? `Flexi Window: ${rules.flexiStart} - ${rules.flexiEnd}`
                : `Office Time: ${rules.officeStart} - ${rules.officeEnd}`}
            </span>
            {rules.isFlexiEnabled && (
              <span className="flex items-center text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full uppercase font-bold tracking-wider ml-1">
                <Zap size={10} className="mr-0.5" /> Flexi Active
              </span>
            )}
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50 font-medium">
            <Download size={18} />
            <span>Export CSV</span>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Bulk Upload
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b text-sm font-semibold text-gray-600">
                <th className="px-6 py-4">{t.employeeId} & {t.fullName}</th>
                <th className="px-6 py-4">{t.inTime}</th>
                <th className="px-6 py-4">{t.outTime}</th>
                <th className="px-6 py-4">{t.workingHours}</th>
                <th className="px-6 py-4">{t.overtime}</th>
                <th className="px-6 py-4">{t.status}</th>
                <th className="px-6 py-4 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {attendanceRows.map((row) => {
                const calcs = calculateWorkingHours(row.inTime, row.outTime, rules);
                return (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">{row.name}</p>
                        <p className="text-xs text-gray-500">{row.id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative">
                        <input 
                          type="time" 
                          defaultValue={row.inTime}
                          className={`p-1 border rounded text-sm focus:ring-1 focus:ring-blue-400 outline-none ${calcs.isLate ? 'border-red-300 bg-red-50' : ''}`}
                        />
                        {calcs.isLate && <span className="absolute -top-4 left-0 text-[10px] text-red-500 font-bold uppercase">Late Entry</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <input 
                        type="time" 
                        defaultValue={row.outTime}
                        className="p-1 border rounded text-sm focus:ring-1 focus:ring-blue-400 outline-none"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{calcs.actualHours} hrs</td>
                    <td className="px-6 py-4 text-sm text-green-600 font-medium">+{calcs.overtimeHours} hrs</td>
                    <td className="px-6 py-4">
                      <select 
                        defaultValue={calcs.isLate ? 'Late' : row.status}
                        className={`text-sm p-1 border rounded bg-transparent focus:ring-1 focus:ring-blue-400 outline-none ${calcs.isLate ? 'text-red-600' : ''}`}
                      >
                        <option value="Present">Present</option>
                        <option value="Late">Late</option>
                        <option value="Absent">Absent</option>
                        <option value="Leave">Leave</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">Save</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceModule;
