import React, { useState } from 'react';
import {
  X,
  Plus,
  Phone,
  User,
  GraduationCap,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  FileSpreadsheet,
  Award,
  AlertTriangle,
  History,
  Info,
  BarChart3,
  Trash2,
  Edit3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getBehaviorLevel } from '../utils/thaiDate';

export const StudentProfileModal: React.FC = () => {
  const {
    selectedStudentForProfile,
    isProfileModalOpen,
    closeProfileModal,
    behaviorLogs,
    openRecordModal,
    updateStudent
  } = useApp();

  const [activeTab, setActiveTab] = useState<'info' | 'history' | 'summary'>('history');
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');

  if (!isProfileModalOpen || !selectedStudentForProfile) return null;

  const student = selectedStudentForProfile;
  const levelInfo = getBehaviorLevel(student.score);

  // Student specific logs
  const studentLogs = behaviorLogs.filter(log => log.studentId === student.id);
  const positiveLogs = studentLogs.filter(log => log.points > 0);
  const negativeLogs = studentLogs.filter(log => log.points < 0);

  const totalAddedPoints = positiveLogs.reduce((acc, l) => acc + l.points, 0);
  const totalDeductedPoints = negativeLogs.reduce((acc, l) => acc + Math.abs(l.points), 0);

  const handleSavePhone = () => {
    updateStudent(student.id, { parentPhone: phoneInput });
    setIsEditingPhone(false);
  };

  return (
    <div
      id="student-profile-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto"
    >
      <div
        id="student-profile-modal"
        className="bg-white w-full max-w-lg rounded-xl shadow-xl border border-gray-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]"
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg text-gray-800">
              โปรไฟล์นักเรียน
            </h3>
          </div>
          <button
            id="close-profile-modal-btn"
            onClick={closeProfileModal}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student Overview Header Card */}
        <div className="p-6 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  className="w-14 h-14 rounded-full object-cover border border-gray-200 shadow-xs"
                />
                <span
                  className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${levelInfo.dotColor}`}
                />
              </div>

              <div className="min-w-0">
                <h4 className="text-base md:text-lg font-bold text-gray-900 truncate">
                  {student.name}
                </h4>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  {student.grade}/{student.room} เลขที่ {student.number} • รหัส {student.studentCode}
                </p>
              </div>
            </div>

            {/* Score Badge */}
            <div className="text-right shrink-0">
              <div className="flex items-baseline justify-end gap-1">
                <span className={`text-2xl font-extrabold ${student.score < 50 ? 'text-red-600' : 'text-gray-800'}`}>
                  {student.score}
                </span>
                <span className="text-xs text-gray-400">คะแนน</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                ระดับ: <span className={`font-bold ${levelInfo.textColor}`}>{levelInfo.level}</span>
              </p>
            </div>
          </div>

          {/* Alert Callout if below threshold */}
          {student.score < 50 && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="text-xs text-red-800 leading-relaxed">
                <span className="font-bold">⚠️ แจ้งเตือน: </span>
                คะแนนความประพฤติต่ำกว่า 50 คะแนน ({student.score} คะแนน) แนะนำให้คุณครูประจำชั้นติดตามและประสานงานผู้ปกครอง
              </div>
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="grid grid-cols-3 border-b border-gray-200 bg-gray-50 text-xs md:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'info'
                ? 'border-blue-600 text-blue-600 bg-white font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>ข้อมูลนักเรียน</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'history'
                ? 'border-blue-600 text-blue-600 bg-white font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <History className="w-4 h-4" />
            <span>ประวัติคะแนน</span>
          </button>

          <button
            onClick={() => setActiveTab('summary')}
            className={`py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'summary'
                ? 'border-blue-600 text-blue-600 bg-white font-bold'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>สรุปรายเดือน</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {/* TAB 1: ข้อมูลนักเรียน */}
          {activeTab === 'info' && (
            <div className="space-y-3.5">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs py-1 border-b border-gray-200/60">
                  <span className="text-gray-500 font-medium">รหัสประจำตัวนักเรียน</span>
                  <span className="font-bold text-gray-800">{student.studentCode}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-gray-200/60">
                  <span className="text-gray-500 font-medium">ระดับชั้น / ห้อง</span>
                  <span className="font-bold text-gray-800">{student.grade} ห้อง {student.room}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-gray-200/60">
                  <span className="text-gray-500 font-medium">เลขที่</span>
                  <span className="font-bold text-gray-800">เลขที่ {student.number}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-gray-200/60">
                  <span className="text-gray-500 font-medium">ครูประจำชั้น</span>
                  <span className="font-bold text-gray-800">{student.advisorTeacher || 'ครูปอ'}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-gray-200/60">
                  <span className="text-gray-500 font-medium">ชื่อผู้ปกครอง</span>
                  <span className="font-bold text-gray-800">{student.parentName || 'นายสมบัติ ใจดี'}</span>
                </div>
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="text-gray-500 font-medium">เบอร์โทรผู้ปกครอง</span>
                  {isEditingPhone ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="text-xs border border-blue-400 rounded-lg px-2 py-0.5 w-28 bg-white"
                      />
                      <button
                        onClick={handleSavePhone}
                        className="text-[11px] bg-blue-600 text-white px-2 py-0.5 rounded-md"
                      >
                        บันทึก
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 font-bold text-gray-800">
                      <a href={`tel:${student.parentPhone || '0812345678'}`} className="text-blue-600 hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        <span>{student.parentPhone || '081-234-5678'}</span>
                      </a>
                      <button
                        onClick={() => {
                          setPhoneInput(student.parentPhone || '');
                          setIsEditingPhone(true);
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Behavior Point Stats Box */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    <span>คะแนนที่ได้รับเพิ่ม</span>
                  </div>
                  <p className="text-xl font-bold text-emerald-800 mt-1">+{totalAddedPoints}</p>
                  <p className="text-[11px] text-emerald-600">{positiveLogs.length} ครั้ง</p>
                </div>

                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200">
                  <div className="flex items-center gap-1.5 text-red-700 text-xs font-semibold">
                    <TrendingDown className="w-4 h-4" />
                    <span>คะแนนที่ถูกหัก</span>
                  </div>
                  <p className="text-xl font-bold text-red-800 mt-1">-{totalDeductedPoints}</p>
                  <p className="text-[11px] text-red-600">{negativeLogs.length} ครั้ง</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ประวัติคะแนน Timeline */}
          {activeTab === 'history' && (
            <div className="space-y-2.5">
              {studentLogs.length > 0 ? (
                studentLogs.map((log) => {
                  const isPositive = log.points > 0;
                  return (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-gray-300 transition-all flex items-center justify-between gap-3"
                    >
                      {/* Left side: Date */}
                      <div className="w-24 shrink-0 text-xs font-medium text-gray-500 font-mono">
                        {log.date}
                      </div>

                      {/* Middle: Point Badge */}
                      <div className="shrink-0">
                        <span
                          className={`inline-flex items-center justify-center min-w-[36px] py-1 px-2 rounded-md text-xs font-bold ${
                            isPositive
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              : 'bg-red-100 text-red-700 border border-red-200'
                          }`}
                        >
                          {isPositive ? `+${log.points}` : log.points}
                        </span>
                      </div>

                      {/* Right side: Description & Note */}
                      <div className="flex-1 min-w-0 pl-1">
                        <p className="text-xs md:text-sm font-semibold text-gray-800 truncate">
                          {log.note || log.behaviorTitle}
                        </p>
                        <p className="text-[10px] text-gray-400">
                          โดย: {log.recordedBy} {log.time && `• ${log.time}`}
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-10 text-center text-gray-400 text-sm">
                  ยังไม่มีประวัติการบันทึกคะแนนสำหรับนักเรียนคนนี้
                </div>
              )}
            </div>
          )}

          {/* TAB 3: สรุปรายเดือน */}
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
                <p className="text-xs font-medium text-gray-500">คะแนนความประพฤติสุทธิปัจจุบัน</p>
                <p className={`text-4xl font-extrabold mt-1 ${student.score < 50 ? 'text-red-600' : 'text-gray-800'}`}>
                  {student.score}
                </p>
                <span className={`inline-block mt-2 px-3 py-0.5 rounded-full text-xs font-medium border ${levelInfo.badgeClass}`}>
                  สถานะ: {levelInfo.level}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-700">สัดส่วนพฤติกรรม</p>
                <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden flex">
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${(positiveLogs.length / (studentLogs.length || 1)) * 100}%` }}
                    title={`เชิงบวก ${positiveLogs.length} ครั้ง`}
                  />
                  <div
                    className="bg-red-500 h-full"
                    style={{ width: `${(negativeLogs.length / (studentLogs.length || 1)) * 100}%` }}
                    title={`เชิงลบ ${negativeLogs.length} ครั้ง`}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 pt-1">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    พฤติกรรมเชิงบวก: {positiveLogs.length} ครั้ง
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    พฤติกรรมเชิงลบ: {negativeLogs.length} ครั้ง
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action Button */}
        <div className="p-4 border-t border-gray-200 bg-gray-50/50">
          <button
            id="profile-add-point-btn"
            onClick={() => {
              openRecordModal(student);
            }}
            className="w-full py-2.5 px-4 rounded-lg font-medium text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ บันทึกพฤติกรรมให้นักเรียนคนนี้</span>
          </button>
        </div>
      </div>
    </div>
  );
};
