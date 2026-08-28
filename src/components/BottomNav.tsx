import React from 'react';
import {
  LayoutDashboard,
  Users,
  Plus,
  BarChart3,
  Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

export const BottomNav: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    openRecordModal,
    unreadAlertsCount
  } = useApp();

  return (
    <nav
      id="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-3 py-1.5 flex items-center justify-around shadow-lg"
    >
      {/* หน้าหลัก */}
      <button
        onClick={() => setActiveTab('dashboard')}
        className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === 'dashboard' ? 'text-blue-600' : 'text-slate-500'
        }`}
      >
        <LayoutDashboard className="w-5 h-5 mb-0.5" />
        <span>หน้าหลัก</span>
      </button>

      {/* รายชื่อนักเรียน */}
      <button
        onClick={() => setActiveTab('students')}
        className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === 'students' ? 'text-blue-600' : 'text-slate-500'
        }`}
      >
        <Users className="w-5 h-5 mb-0.5" />
        <span>รายชื่อนักเรียน</span>
      </button>

      {/* Quick Center Add Button (+) */}
      <button
        id="mobile-center-add-btn"
        onClick={() => openRecordModal()}
        className="w-12 h-12 -mt-5 rounded-full bg-gradient-to-tr from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/40 flex items-center justify-center active:scale-95 transition-transform"
        aria-label="บันทึกคะแนน"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      {/* รายงาน */}
      <button
        onClick={() => setActiveTab('reports')}
        className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === 'reports' ? 'text-blue-600' : 'text-slate-500'
        }`}
      >
        <BarChart3 className="w-5 h-5 mb-0.5" />
        <span>รายงาน</span>
      </button>

      {/* แจ้งเตือน */}
      <button
        onClick={() => setActiveTab('alerts')}
        className={`relative flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
          activeTab === 'alerts' ? 'text-blue-600' : 'text-slate-500'
        }`}
      >
        <Bell className="w-5 h-5 mb-0.5" />
        {unreadAlertsCount > 0 && (
          <span className="absolute top-0.5 right-2 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
            {unreadAlertsCount}
          </span>
        )}
        <span>แจ้งเตือน</span>
      </button>
    </nav>
  );
};
