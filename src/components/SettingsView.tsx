import React, { useState } from 'react';
import {
  Settings,
  Users,
  School,
  Tag,
  Sliders,
  UserCheck,
  Bell,
  HardDrive,
  Info,
  Plus,
  Trash2,
  Edit2,
  Check,
  RotateCcw,
  Download,
  Upload,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BehaviorItem, ScoreSettings } from '../types';
import { getBehaviorIcon } from './RecordScoreModal';

export const SettingsView: React.FC = () => {
  const {
    behaviorItems,
    addBehaviorItem,
    updateBehaviorItem,
    deleteBehaviorItem,
    settings,
    updateSettings,
    teachers,
    currentTeacher,
    switchTeacher,
    resetToDefaults,
    students
  } = useApp();

  const [activeSection, setActiveSection] = useState<
    'main' | 'behaviors' | 'scores' | 'teachers' | 'backup'
  >('main');

  // New Behavior Item Form State
  const [newTitle, setNewTitle] = useState('');
  const [newPoints, setNewPoints] = useState<number>(2);
  const [newType, setNewType] = useState<'positive' | 'negative'>('positive');
  const [newCategory, setNewCategory] = useState<'attendance' | 'academic' | 'moral' | 'discipline' | 'general'>('moral');
  const [newIcon, setNewIcon] = useState('heart');
  const [newDesc, setNewDesc] = useState('');
  const [isAddBehaviorOpen, setIsAddBehaviorOpen] = useState(false);

  // Score Settings Form State
  const [tempAlertThreshold, setTempAlertThreshold] = useState(settings.alertThreshold);
  const [tempExcellentThreshold, setTempExcellentThreshold] = useState(settings.excellentThreshold);
  const [tempMaxScore, setTempMaxScore] = useState(settings.maxScore);

  const handleSaveScoreSettings = () => {
    updateSettings({
      alertThreshold: Number(tempAlertThreshold),
      excellentThreshold: Number(tempExcellentThreshold),
      maxScore: Number(tempMaxScore)
    });
    alert('บันทึกการตั้งค่าเกณฑ์คะแนนเรียบร้อยแล้ว');
  };

  const handleCreateBehavior = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addBehaviorItem({
      title: newTitle.trim(),
      points: newType === 'positive' ? Math.abs(newPoints) : -Math.abs(newPoints),
      type: newType,
      category: newCategory,
      icon: newIcon,
      description: newDesc.trim() || undefined
    });

    setNewTitle('');
    setNewPoints(2);
    setNewDesc('');
    setIsAddBehaviorOpen(false);
  };

  // Export JSON backup
  const handleExportJSON = () => {
    const data = {
      students,
      behaviorItems,
      settings,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-behavior-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="settings-view" className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            <span>ตั้งค่าระบบ (Settings)</span>
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            ปรับแต่งพฤติกรรม เกณฑ์คะแนนความประพฤติ และการจัดการบัญชี
          </p>
        </div>

        {activeSection !== 'main' && (
          <button
            onClick={() => setActiveSection('main')}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
          >
            ← กลับหน้าหลักการตั้งค่า
          </button>
        )}
      </div>

      {/* Main Settings Menu (Matching Screenshot) */}
      {activeSection === 'main' && (
        <div className="space-y-5">
          {/* Section: จัดการข้อมูล */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-gray-50/70 border-b border-gray-200">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                จัดการข้อมูล
              </h4>
            </div>

            <div className="divide-y divide-gray-100">
              <div
                onClick={() => setActiveSection('behaviors')}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">ประเภทพฤติกรรม</p>
                    <p className="text-xs text-gray-400">เพิ่ม/ลบ/แก้ไข รายการและคะแนนพฤติกรรม ({behaviorItems.length} รายการ)</p>
                  </div>
                </div>
                <span className="text-gray-400">›</span>
              </div>

              <div
                onClick={() => setActiveSection('scores')}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">กำหนดเกณฑ์คะแนน</p>
                    <p className="text-xs text-gray-400">คะแนนเริ่มต้น (100) และเกณฑ์แจ้งเตือน ({settings.alertThreshold} คะแนน)</p>
                  </div>
                </div>
                <span className="text-gray-400">›</span>
              </div>

              <div
                onClick={() => setActiveSection('teachers')}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">บัญชีผู้ใช้งานครู</p>
                    <p className="text-xs text-gray-400">ปัจจุบันใช้งานในชื่อ: {currentTeacher.name} ({currentTeacher.role})</p>
                  </div>
                </div>
                <span className="text-gray-400">›</span>
              </div>
            </div>
          </div>

          {/* Section: ตั้งค่าอื่นๆ */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-gray-50/70 border-b border-gray-200">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                ตั้งค่าอื่นๆ
              </h4>
            </div>

            <div className="divide-y divide-gray-100">
              <div
                onClick={() => setActiveSection('backup')}
                className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <HardDrive className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">สำรองและกู้คืนข้อมูล</p>
                    <p className="text-xs text-gray-400">ส่งออกข้อมูล JSON และรีเซ็ตข้อมูลตัวอย่าง</p>
                  </div>
                </div>
                <span className="text-gray-400">›</span>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center">
                    <Info className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">เกี่ยวกับระบบ</p>
                    <p className="text-xs text-gray-400">Student Behavior System • เวอร์ชั่น 1.0.0 (2567)</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-md">
                  v1.0.0
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Section: จัดการพฤติกรรม (Behavior Items) */}
      {activeSection === 'behaviors' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-gray-900">รายการพฤติกรรมทั้งหมด</h4>
            <button
              onClick={() => setIsAddBehaviorOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ เพิ่มพฤติกรรม</span>
            </button>
          </div>

          {/* Behavior items list */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xs divide-y divide-gray-100 overflow-hidden">
            {behaviorItems.map((item) => (
              <div key={item.id} className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    item.type === 'positive' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {getBehaviorIcon(item.icon, 'w-4 h-4')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                    {item.description && <p className="text-xs text-gray-400">{item.description}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md font-mono ${
                    item.points > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.points > 0 ? `+${item.points}` : item.points} คะแนน
                  </span>

                  <button
                    onClick={() => deleteBehaviorItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    title="ลบ"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Behavior Modal */}
          {isAddBehaviorOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-xs">
              <div className="bg-white w-full max-w-md rounded-xl shadow-xl border border-gray-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <h4 className="font-bold text-sm text-gray-900">เพิ่มรายการพฤติกรรมใหม่</h4>
                  <button onClick={() => setIsAddBehaviorOpen(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">✕</button>
                </div>

                <form onSubmit={handleCreateBehavior} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">ชื่อพฤติกรรม *</label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น ช่วยเหลือกิจกรรมโรงเรียน"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-xs rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">ประเภท</label>
                      <select
                        value={newType}
                        onChange={(e) => setNewType(e.target.value as 'positive' | 'negative')}
                        className="w-full bg-gray-50 border border-gray-200 text-xs rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="positive">🟢 เชิงบวก (เพิ่มคะแนน)</option>
                        <option value="negative">🔴 เชิงลบ (หักคะแนน)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">จำนวนคะแนน</label>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        required
                        value={newPoints}
                        onChange={(e) => setNewPoints(Number(e.target.value))}
                        className="w-full bg-gray-50 border border-gray-200 text-xs rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">คำอธิบาย</label>
                    <input
                      type="text"
                      placeholder="เช่น ปฏิบัติหน้าที่ด้วยความตั้งใจ"
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-xs rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => setIsAddBehaviorOpen(false)}
                      className="px-3.5 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-xs cursor-pointer"
                    >
                      บันทึก
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Sub-Section: กำหนดเกณฑ์คะแนน (Score Thresholds) */}
      {activeSection === 'scores' && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h4 className="font-bold text-base text-gray-900">กำหนดเกณฑ์คะแนนความประพฤติ</h4>

          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                คะแนนเริ่มต้นเต็ม (Initial Score)
              </label>
              <input
                type="number"
                value={tempMaxScore}
                onChange={(e) => setTempMaxScore(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-[11px] text-gray-400 mt-1">คะแนนเริ่มต้นของนักเรียนทุกคนเมื่อเปิดภาคเรียน (ปกติ 100 คะแนน)</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                เกณฑ์แจ้งเตือนครูประจำชั้น (🔴 Alert Threshold)
              </label>
              <input
                type="number"
                value={tempAlertThreshold}
                onChange={(e) => setTempAlertThreshold(Number(e.target.value))}
                className="w-full bg-red-50 border border-red-200 text-red-800 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                เมื่อคะแนนต่ำกว่าเกณฑ์นี้ (เช่น 50 คะแนน) ระบบจะสร้างการแจ้งเตือนส่งถึงครูทันที
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                เกณฑ์ระดับ "ดีมาก" (🟢 Outstanding Score)
              </label>
              <input
                type="number"
                value={tempExcellentThreshold}
                onChange={(e) => setTempExcellentThreshold(Number(e.target.value))}
                className="w-full bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <p className="text-[11px] text-gray-400 mt-1">
                คะแนนระดับดีมาก (ปกติ ≥ 80 คะแนน)
              </p>
            </div>

            <button
              onClick={handleSaveScoreSettings}
              className="w-full py-2.5 px-4 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs cursor-pointer transition-colors"
            >
              บันทึกการตั้งค่าเกณฑ์คะแนน
            </button>
          </div>
        </div>
      )}

      {/* Sub-Section: บัญชีครู (Teachers) */}
      {activeSection === 'teachers' && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h4 className="font-bold text-base text-gray-900">เลือกบัญชีครูผู้ใช้งาน</h4>
          <p className="text-xs text-gray-500">
            คลิกเลือกบัญชีครูประจำชั้นที่ต้องการเข้าใช้งาน
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {teachers.map((t) => {
              const isCurrent = t.id === currentTeacher.id;
              return (
                <div
                  key={t.id}
                  onClick={() => switchTeacher(t.id)}
                  className={`p-4 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                    isCurrent
                      ? 'bg-blue-50 border-blue-500 shadow-xs ring-1 ring-blue-500'
                      : 'bg-white border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                    <div>
                      <p className="text-sm font-bold text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  {isCurrent && <Check className="w-5 h-5 text-blue-600" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-Section: สำรองข้อมูล (Backup) */}
      {activeSection === 'backup' && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h4 className="font-bold text-base text-gray-900">สำรองและกู้คืนข้อมูล</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleExportJSON}
              className="p-5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-colors"
            >
              <Download className="w-6 h-6 text-emerald-600" />
              <span className="text-xs font-bold text-gray-900">ดาวน์โหลดไฟล์สำรอง (JSON)</span>
              <span className="text-[11px] text-gray-500">บันทึกข้อมูลนักเรียนและคะแนนเก็บไว้</span>
            </button>

            <button
              onClick={() => {
                if (confirm('คุณต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?')) {
                  resetToDefaults();
                  alert('รีเซ็ตข้อมูลตัวอย่างเรียบร้อยแล้ว');
                }
              }}
              className="p-5 rounded-xl border border-red-200 bg-red-50/50 hover:bg-red-50 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-6 h-6 text-red-600" />
              <span className="text-xs font-bold text-red-700">รีเซ็ตข้อมูลตัวอย่างทั้งหมด</span>
              <span className="text-[11px] text-red-500">ล้างประวัติที่แก้ไขและโหลดข้อมูลตั้งต้น</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
