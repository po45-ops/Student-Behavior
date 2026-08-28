import React from 'react';
import {
  Menu,
  Bell,
  Plus,
  ChevronDown,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TopHeaderProps {
  onMobileMenuToggle?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onMobileMenuToggle }) => {
  const {
    activeTab,
    setActiveTab,
    selectedTerm,
    setSelectedTerm,
    unreadAlertsCount,
    openRecordModal,
    currentTeacher,
    setIsLoginModalOpen
  } = useApp();

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'หน้าหลัก';
      case 'students':
        return 'รายชื่อนักเรียน';
      case 'record':
        return 'บันทึกคะแนน';
      case 'reports':
        return 'รายงานผลและสถิติ';
      case 'alerts':
        return 'การแจ้งเตือนพฤติกรรม';
      case 'settings':
        return 'ตั้งค่าระบบ';
      default:
        return 'แดชบอร์ด';
    }
  };

  return (
    <header
      id="top-header"
      className="sticky top-0 z-30 bg-white border-b border-gray-200 h-16 px-4 md:px-8 flex items-center justify-between"
    >
      {/* Left Side: Breadcrumbs & Mobile Menu */}
      <div className="flex items-center gap-3">
        <button
          id="mobile-menu-btn"
          onClick={onMobileMenuToggle}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none"
          aria-label="เปิดเมนู"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400 font-normal">Home</span>
          <span className="text-gray-300">/</span>
          <h2 className="font-semibold text-gray-800 tracking-tight">
            {getPageTitle()}
          </h2>
        </div>
      </div>

      {/* Right Side: Term Selector, Alerts & Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Term Selector */}
        <div className="relative">
          <select
            id="term-selector"
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="appearance-none bg-gray-50 hover:bg-gray-100/80 border border-gray-200 text-xs md:text-sm font-medium text-gray-700 py-1.5 pl-3 pr-8 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <option value="ภาคเรียนที่ 1/2567">ภาคเรียนที่ 1/2567</option>
            <option value="ภาคเรียนที่ 2/2567">ภาคเรียนที่ 2/2567</option>
            <option value="ภาคเรียนที่ 1/2568">ภาคเรียนที่ 1/2568</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Alert Notification Bell */}
        <button
          id="header-alerts-btn"
          onClick={() => setActiveTab('alerts')}
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          title="การแจ้งเตือน"
        >
          <Bell className="w-5 h-5" />
          {unreadAlertsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex items-center justify-center rounded-full h-4 w-4 bg-red-500 text-[10px] font-bold text-white leading-none border-2 border-white">
                {unreadAlertsCount}
              </span>
            </span>
          )}
        </button>

        {/* Subtle Divider */}
        <div className="h-6 w-[1px] bg-gray-200 hidden sm:block"></div>

        {/* Quick Record Button */}
        <button
          id="header-record-btn"
          onClick={() => openRecordModal()}
          className="hidden sm:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>บันทึกพฤติกรรม</span>
        </button>

        {/* Mobile Teacher Profile Click */}
        <button
          id="mobile-teacher-btn"
          onClick={() => setIsLoginModalOpen(true)}
          className="md:hidden flex items-center gap-1.5 pl-1"
        >
          <img
            src={currentTeacher.avatar}
            alt={currentTeacher.name}
            className="w-8 h-8 rounded-full object-cover border border-gray-200"
          />
        </button>
      </div>
    </header>
  );
};
