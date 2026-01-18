
import React from 'react';
import { useApp } from '../store';
import { translations } from '../translations';
import { Users, UserCheck, CalendarDays, Wallet } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend 
} from 'recharts';

const Dashboard: React.FC = () => {
  const { lang, employees } = useApp();
  const t = translations[lang];

  const stats = [
    { label: t.totalEmployees, value: employees.length, icon: Users, color: 'bg-blue-500' },
    { label: t.presentToday, value: '18', icon: UserCheck, color: 'bg-green-500' },
    { label: t.pendingLeaves, value: '3', icon: CalendarDays, color: 'bg-amber-500' },
    { label: t.monthlyPayroll, value: '৳ 4.5M', icon: Wallet, color: 'bg-purple-500' },
  ];

  const attendanceData = [
    { name: 'Sun', present: 20, absent: 2 },
    { name: 'Mon', present: 21, absent: 1 },
    { name: 'Tue', present: 18, absent: 4 },
    { name: 'Wed', present: 22, absent: 0 },
    { name: 'Thu', present: 19, absent: 3 },
  ];

  const deptData = [
    { name: 'IT', value: 8 },
    { name: 'HR', value: 4 },
    { name: 'Finance', value: 3 },
    { name: 'Sales', value: 7 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className={`${stat.color} p-3 rounded-xl text-white`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendance Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="text-lg font-bold mb-6">{t.attendanceSummary}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Pie Chart */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="text-lg font-bold mb-6">{t.activeEmployees} (by Dept)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
