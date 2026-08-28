import React, { useState } from 'react';
import {
  Bell,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MessageSquare,
  Clock,
  UserCheck,
  CheckCheck,
  Filter,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TeacherAlert } from '../types';

export const NotificationsView: React.FC = () => {
  const {
    alerts,
    students,
    markAlertRead,
    markAllAlertsRead,
    updateAlertStatus,
    openProfileModal
  } = useApp();

  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'contacted' | 'resolved'>('all');
  const [selectedAlertForNote, setSelectedAlertForNote] = useState<TeacherAlert | null>(null);
  const [followUpInput, setFollowUpInput] = useState('');

  const filteredAlerts = alerts.filter(a => {
    if (filterStatus === 'all') return true;
    return a.status === filterStatus;
  });

  const unreadCount = alerts.filter(a => !a.isRead).length;

  const handleOpenNoteModal = (alert: TeacherAlert) => {
    setSelectedAlertForNote(alert);
    setFollowUpInput(alert.followUpNote || '');
  };

  const handleSaveFollowUp = () => {
    if (!selectedAlertForNote) return;
    updateAlertStatus(selectedAlertForNote.id, 'contacted', followUpInput);
    setSelectedAlertForNote(null);
  };

  return (
    <div id="notifications-view" className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Bar */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Bell className="w-5 h-5 text-red-500" />
            <span>ระบบแจ้งเตือนครูประจำชั้น</span>
            {unreadCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 font-bold border border-red-200">
                {unreadCount} ข้อความใหม่
              </span>
            )}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            แจ้งเตือนอัตโนมัติเมื่อนักเรียนมีคะแนนต่ำกว่า 50 คะแนน หรือมีพฤติกรรมเร่งด่วนที่ต้องติดตาม
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAlertsRead}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <CheckCheck className="w-4 h-4" />
            <span>อ่านทั้งหมดแล้ว</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'ทั้งหมด' },
          { id: 'pending', label: '🔴 รอดำเนินการ' },
          { id: 'contacted', label: '🟡 ติดต่อผู้ปกครองแล้ว' },
          { id: 'resolved', label: '🟢 แก้ไขเรียบร้อย' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterStatus(f.id as any)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
              filterStatus === f.id
                ? 'bg-blue-600 text-white shadow-xs font-semibold'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Alert Card List */}
      <div className="space-y-3.5">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => {
            const student = students.find(s => s.id === alert.studentId);
            return (
              <div
                key={alert.id}
                className={`p-5 rounded-xl border transition-all ${
                  !alert.isRead
                    ? 'bg-red-50/40 border-red-200 shadow-xs'
                    : 'bg-white border-gray-200 shadow-xs'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  {/* Left Side: Warning Icon & Message */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                      <AlertTriangle className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-700">
                          🔴 แจ้งเตือนเร่งด่วน
                        </span>
                        <h4 className="font-bold text-sm md:text-base text-gray-900">
                          {alert.studentName} ({alert.grade}/{alert.room} เลขที่ {alert.studentNumber})
                        </h4>
                        <span className="text-xs font-bold text-red-600 px-2 py-0.5 rounded-md bg-white border border-red-200 font-mono">
                          คะแนน: {alert.score} คะแนน
                        </span>
                      </div>

                      <p className="text-xs md:text-sm text-gray-600 mt-1.5 leading-relaxed">
                        {alert.message}
                      </p>

                      <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
                        <span className="flex items-center gap-1 font-mono">
                          <Clock className="w-3.5 h-3.5" />
                          {alert.date}
                        </span>
                        {alert.status === 'contacted' && (
                          <span className="text-amber-600 font-medium">
                            • ติดต่อผู้ปกครองแล้ว ({alert.followUpNote || 'บันทึกการพูดคุยแล้ว'})
                          </span>
                        )}
                        {alert.status === 'resolved' && (
                          <span className="text-emerald-600 font-medium">
                            • แก้ไขและติดตามผลเรียบร้อย
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Actions */}
                  <div className="flex items-center gap-2 self-end md:self-center shrink-0 pt-2 md:pt-0">
                    <button
                      onClick={() => handleOpenNoteModal(alert)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>บันทึกการติดตาม</span>
                    </button>

                    {student && (
                      <button
                        onClick={() => {
                          markAlertRead(alert.id);
                          openProfileModal(student);
                        }}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>เปิดประวัตินักเรียน</span>
                      </button>
                    )}

                    {alert.status !== 'resolved' && (
                      <button
                        onClick={() => updateAlertStatus(alert.id, 'resolved')}
                        className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                        title="เสร็จสิ้น"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white p-12 rounded-xl border border-gray-200 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
            <p className="text-base font-bold text-gray-700">ไม่มีการแจ้งเตือนที่ค้างอยู่</p>
            <p className="text-xs text-gray-400 mt-1">
              นักเรียนทุกคนมีคะแนนความประพฤติในเกณฑ์ปกติ
            </p>
          </div>
        )}
      </div>

      {/* Follow-up Note Modal */}
      {selectedAlertForNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>บันทึกการติดตามนักเรียน ({selectedAlertForNote.studentName})</span>
              </h4>
              <button onClick={() => setSelectedAlertForNote(null)} className="text-gray-400 hover:text-gray-600 cursor-pointer">✕</button>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-gray-500">
                ระบุผลการพูดคุยกับนักเรียนหรือผู้ปกครอง เช่น แผนปรับปรุงพฤติกรรม หรือข้อตกลงร่วมกัน
              </p>

              <textarea
                rows={3}
                value={followUpInput}
                onChange={(e) => setFollowUpInput(e.target.value)}
                placeholder="เช่น โทรแจ้งคุณแม่เรียบร้อยแล้ว นัดเข้ามาพบวันศุกร์นี้เพื่อวางแผนการปรับปรุงพฤติกรรม..."
                className="w-full bg-gray-50 border border-gray-200 text-xs rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAlertForNote(null)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="button"
                  onClick={handleSaveFollowUp}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs cursor-pointer"
                >
                  บันทึกผล
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
