import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  PlusCircle,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    unreadAlertsCount,
    currentTeacher,
    setIsLoginModalOpen,
    openRecordModal
  } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'หน้าหลัก', icon: LayoutDashboard },
    { id: 'students', label: 'รายชื่อนักเรียน', icon: Users },
    { id: 'record', label: 'บันทึกคะแนน', icon: PlusCircle },
    { id: 'reports', label: 'รายงาน', icon: BarChart3 },
    { id: 'alerts', label: 'แจ้งเตือน', icon: Bell },
    { id: 'settings', label: 'ตั้งค่าระบบ', icon: Settings },
  ];

  return (
    <aside
      id="main-sidebar"
      className="hidden md:flex flex-col w-64 bg-[#111827] border-r border-gray-800 min-h-screen shrink-0 select-none text-gray-300"
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-gray-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-sm text-white tracking-wide leading-tight">
            Student Behavior
          </h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
            ระบบดูแลความประพฤติ
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => {
                if (item.id === 'record') {
                  openRecordModal();
                } else {
                  setActiveTab(item.id);
                }
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 border-l-4 border-blue-500 font-semibold'
                  : 'text-gray-400 hover:bg-gray-800/80 hover:text-gray-200 border-l-4 border-transparent font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.id === 'alerts' && unreadAlertsCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1.5 text-[10px] font-bold text-white bg-red-500 rounded-full shadow-xs">
                  {unreadAlertsCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Teacher Profile & Switcher */}
      <div className="p-3 border-t border-gray-800 bg-gray-900/90">
        <div
          id="teacher-profile-card"
          onClick={() => setIsLoginModalOpen(true)}
          className="group flex items-center gap-3 p-2.5 rounded-lg bg-gray-800/70 border border-gray-700/60 hover:border-gray-600 hover:bg-gray-800 transition-all cursor-pointer"
        >
          <img
            src={currentTeacher.avatar}
            alt={currentTeacher.name}
            className="w-9 h-9 rounded-full object-cover border border-gray-700"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate group-hover:text-blue-400 transition-colors">
              {currentTeacher.name}
            </p>
            <p className="text-[11px] text-gray-400 truncate">
              {currentTeacher.role}
            </p>
          </div>
          <UserCheck className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-400 shrink-0" />
        </div>

        <button
          id="switch-account-btn"
          onClick={() => setIsLoginModalOpen(true)}
          className="mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 px-2 text-xs font-medium text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>สลับบัญชีผู้ใช้ / ออกจากระบบ</span>
        </button>
      </div>
    </aside>
  );
};
