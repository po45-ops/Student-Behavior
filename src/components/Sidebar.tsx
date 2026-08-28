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
      className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 min-h-screen shrink-0 select-none"
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-100 flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <GraduationCap className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-800 leading-tight tracking-tight">
            Student Behavior
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            ระบบคะแนนความประพฤติ
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto">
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
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 shadow-xs font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.id === 'alerts' && unreadAlertsCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-rose-500 rounded-full shadow-xs">
                  {unreadAlertsCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Teacher Profile & Switcher */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/70">
        <div
          id="teacher-profile-card"
          onClick={() => setIsLoginModalOpen(true)}
          className="group flex items-center gap-3 p-2 rounded-xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer"
        >
          <img
            src={currentTeacher.avatar}
            alt={currentTeacher.name}
            className="w-10 h-10 rounded-full object-cover border border-slate-200"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-blue-600">
              {currentTeacher.name}
            </p>
            <p className="text-xs text-slate-500 truncate">
              {currentTeacher.role}
            </p>
          </div>
          <UserCheck className="w-4 h-4 text-slate-400 group-hover:text-blue-500 shrink-0" />
        </div>

        <button
          id="switch-account-btn"
          onClick={() => setIsLoginModalOpen(true)}
          className="mt-2 w-full flex items-center justify-center gap-2 py-1.5 px-3 text-xs font-medium text-slate-600 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>สลับบัญชีผู้ใช้ / ออกจากระบบ</span>
        </button>
      </div>
    </aside>
  );
};
