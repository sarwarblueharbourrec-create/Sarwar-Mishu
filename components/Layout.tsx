
import React from 'react';
import { useApp } from '../store';
import { translations } from '../translations';
import { 
  Users, 
  Calendar, 
  Clock, 
  FileText, 
  CreditCard, 
  Settings, 
  LayoutDashboard,
  LogOut,
  Languages
} from 'lucide-react';

interface LayoutProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, children }) => {
  const { lang, setLang } = useApp();
  const t = translations[lang];

  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'employees', label: t.employees, icon: Users },
    { id: 'attendance', label: t.attendance, icon: Clock },
    { id: 'leave', label: t.leave, icon: Calendar },
    { id: 'payroll', label: t.payroll, icon: CreditCard },
    { id: 'reports', label: t.reports, icon: FileText },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">HR</div>
          <span className="text-xl font-bold tracking-tight">HRFlow Pro</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-semibold text-gray-800">
            {menuItems.find(m => m.id === activeTab)?.label}
          </h2>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="flex items-center space-x-2 px-3 py-1.5 border rounded-full hover:bg-gray-50 transition-colors"
            >
              <Languages size={18} className="text-blue-600" />
              <span className="text-sm font-medium">{lang === 'en' ? 'বাংলা' : 'English'}</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              A
            </div>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
