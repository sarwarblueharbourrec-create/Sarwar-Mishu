
import React, { useState } from 'react';
// Added AppProvider to the imports from ./store
import { useApp, AppProvider } from './store';
import Layout from './components/Layout';
import Dashboard from './modules/Dashboard';
import EmployeeModule from './modules/EmployeeModule';
import AttendanceModule from './modules/AttendanceModule';
import PayrollModule from './modules/PayrollModule';
import { Zap } from 'lucide-react';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { rules, setRules } = useApp();

  const handleRuleChange = (field: string, value: any) => {
    setRules({ ...rules, [field]: value });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'employees': return <EmployeeModule />;
      case 'attendance': return <AttendanceModule />;
      case 'payroll': return <PayrollModule />;
      case 'leave': 
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
            <div className="p-8 bg-white border-2 border-dashed rounded-3xl text-center max-w-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Leave Management</h3>
              <p>Module currently in development. Will support Casual, Sick, and Earned leave tracking.</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
             <div className="p-8 bg-white border-2 border-dashed rounded-3xl text-center max-w-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Advanced Reports</h3>
              <p>Download Daily, Weekly, and Monthly PDF/Excel reports from here.</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-4xl space-y-8">
            <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
              <h3 className="text-xl font-bold border-b pb-4 flex items-center gap-2">
                Standard Rules Configuration
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Office Start Time</label>
                  <input 
                    type="time" 
                    value={rules.officeStart} 
                    onChange={(e) => handleRuleChange('officeStart', e.target.value)}
                    className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Office End Time</label>
                  <input 
                    type="time" 
                    value={rules.officeEnd} 
                    onChange={(e) => handleRuleChange('officeEnd', e.target.value)}
                    className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Break Hours</label>
                  <input 
                    type="number" 
                    value={rules.breakHours} 
                    onChange={(e) => handleRuleChange('breakHours', Number(e.target.value))}
                    className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Late Tolerance (Mins)</label>
                  <input 
                    type="number" 
                    value={rules.lateTolerance} 
                    onChange={(e) => handleRuleChange('lateTolerance', Number(e.target.value))}
                    className="w-full p-2 border rounded outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
              </div>
            </div>

            <div className={`p-8 rounded-2xl border shadow-sm space-y-6 transition-all duration-300 ${rules.isFlexiEnabled ? 'bg-amber-50 border-amber-200' : 'bg-white opacity-80'}`}>
              <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Zap className={rules.isFlexiEnabled ? 'text-amber-500' : 'text-gray-400'} />
                  Flexible In-Time Module
                </h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={rules.isFlexiEnabled} 
                    onChange={(e) => handleRuleChange('isFlexiEnabled', e.target.checked)} 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  <span className="ml-3 text-sm font-medium text-gray-700">{rules.isFlexiEnabled ? 'Enabled' : 'Disabled'}</span>
                </label>
              </div>

              {rules.isFlexiEnabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Flexi Window Start</label>
                    <input 
                      type="time" 
                      value={rules.flexiStart} 
                      onChange={(e) => handleRuleChange('flexiStart', e.target.value)}
                      className="w-full p-2 border border-amber-300 rounded outline-none focus:ring-2 focus:ring-amber-500" 
                    />
                    <p className="text-[10px] text-amber-600 italic">Employees can clock-in as early as this time.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">Flexi Window End</label>
                    <input 
                      type="time" 
                      value={rules.flexiEnd} 
                      onChange={(e) => handleRuleChange('flexiEnd', e.target.value)}
                      className="w-full p-2 border border-amber-300 rounded outline-none focus:ring-2 focus:ring-amber-500" 
                    />
                    <p className="text-[10px] text-amber-600 italic">Employees arriving after this time (+ tolerance) are marked Late.</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex justify-end">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95">
                Save All Settings
              </button>
            </div>
          </div>
        );
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
