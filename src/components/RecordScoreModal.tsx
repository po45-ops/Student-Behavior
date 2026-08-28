import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  Users,
  Shirt,
  Heart,
  FileCheck,
  Award,
  Sparkles,
  AlertCircle,
  MessageSquareOff,
  FileX,
  Swords,
  DoorOpen,
  Smartphone,
  Trash2,
  Brush,
  ChevronDown,
  Search,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Student, BehaviorItem } from '../types';
import { getBehaviorLevel } from '../utils/thaiDate';

// Icon map for behaviors
export const getBehaviorIcon = (iconName: string, className: string = 'w-5 h-5') => {
  switch (iconName) {
    case 'clock':
      return <Clock className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'broom':
      return <Brush className={className} />;
    case 'shirt':
      return <Shirt className={className} />;
    case 'file-check':
      return <FileCheck className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'alert-circle':
      return <AlertCircle className={className} />;
    case 'message-square-off':
      return <MessageSquareOff className={className} />;
    case 'file-x':
      return <FileX className={className} />;
    case 'swords':
      return <Swords className={className} />;
    case 'door-open':
      return <DoorOpen className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'trash-2':
      return <Trash2 className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export const RecordScoreModal: React.FC = () => {
  const {
    students,
    behaviorItems,
    selectedStudentForRecord,
    isRecordModalOpen,
    closeRecordModal,
    recordBehavior
  } = useApp();

  const [activeTab, setActiveTab] = useState<'positive' | 'negative'>('positive');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedBehavior, setSelectedBehavior] = useState<BehaviorItem | null>(null);
  const [note, setNote] = useState('');
  const [isStudentPickerOpen, setIsStudentPickerOpen] = useState(false);
  const [searchStudentQuery, setSearchStudentQuery] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState<{
    show: boolean;
    text: string;
    points: number;
    alertTriggered?: boolean;
  } | null>(null);

  // Sync selected student
  useEffect(() => {
    if (selectedStudentForRecord) {
      setSelectedStudent(selectedStudentForRecord);
    } else if (students.length > 0 && !selectedStudent) {
      setSelectedStudent(students[0]);
    }
  }, [selectedStudentForRecord, students]);

  // Set default selected behavior when tab changes
  useEffect(() => {
    const available = behaviorItems.filter(b => b.type === activeTab);
    if (available.length > 0) {
      setSelectedBehavior(available[0]);
    }
  }, [activeTab, behaviorItems]);

  if (!isRecordModalOpen) return null;

  const currentStudent = selectedStudent || students[0];
  const levelInfo = currentStudent ? getBehaviorLevel(currentStudent.score) : null;
  const filteredBehaviors = behaviorItems.filter(b => b.type === activeTab);

  const filteredStudentList = students.filter(s => {
    if (!searchStudentQuery) return true;
    const q = searchStudentQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.studentCode.includes(q) ||
      s.grade.includes(q) ||
      s.room.includes(q)
    );
  });

  const handleSave = () => {
    if (!currentStudent || !selectedBehavior) return;

    const result = recordBehavior(
      currentStudent.id,
      selectedBehavior.id,
      note.trim() || undefined
    );

    if (result.success) {
      setFeedbackMessage({
        show: true,
        text: `บันทึกคะแนน ${selectedBehavior.title} เรียบร้อยแล้ว`,
        points: selectedBehavior.points,
        alertTriggered: result.alertTriggered
      });

      // Clear note
      setNote('');

      // Auto close after brief display
      setTimeout(() => {
        setFeedbackMessage(null);
        closeRecordModal();
      }, 1400);
    }
  };

  return (
    <div
      id="record-score-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
    >
      <div
        id="record-score-modal"
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${activeTab === 'positive' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
              {activeTab === 'positive' ? <Plus className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
            </div>
            <h3 className="font-bold text-lg text-slate-800">
              บันทึกพฤติกรรม
            </h3>
          </div>
          <button
            id="close-record-modal-btn"
            onClick={closeRecordModal}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback Success Banner */}
        {feedbackMessage && (
          <div
            className={`p-3 text-center text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
              feedbackMessage.points > 0
                ? 'bg-emerald-500 text-white'
                : 'bg-rose-500 text-white'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{feedbackMessage.text}</span>
            <span className="font-bold px-2 py-0.5 rounded-full bg-white/20">
              {feedbackMessage.points > 0 ? `+${feedbackMessage.points}` : feedbackMessage.points}
            </span>
          </div>
        )}

        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Selected Student Card */}
          {currentStudent && (
            <div className="relative">
              <div
                onClick={() => setIsStudentPickerOpen(!isStudentPickerOpen)}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-400 flex items-center justify-between gap-3 cursor-pointer transition-all shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={currentStudent.avatarUrl}
                    alt={currentStudent.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm md:text-base font-bold text-slate-800 truncate">
                      {currentStudent.name}
                    </p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {currentStudent.grade}/{currentStudent.room} เลขที่ {currentStudent.number}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className={`text-xl font-extrabold ${currentStudent.score < 50 ? 'text-rose-600' : 'text-slate-800'}`}>
                        {currentStudent.score}
                      </span>
                      <span className="text-xs text-slate-400">คะแนน</span>
                    </div>
                    {levelInfo && (
                      <p className="text-[11px] text-slate-500">
                        ระดับ: <span className="font-semibold text-slate-700">{levelInfo.level}</span>
                      </p>
                    )}
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
                </div>
              </div>

              {/* Student Picker Dropdown */}
              {isStudentPickerOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 space-y-2 max-h-60 overflow-y-auto">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ค้นหานักเรียน..."
                      value={searchStudentQuery}
                      onChange={(e) => setSearchStudentQuery(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="divide-y divide-slate-100">
                    {filteredStudentList.map(st => (
                      <div
                        key={st.id}
                        onClick={() => {
                          setSelectedStudent(st);
                          setIsStudentPickerOpen(false);
                          setSearchStudentQuery('');
                        }}
                        className={`p-2 flex items-center justify-between text-xs rounded-xl hover:bg-blue-50 cursor-pointer ${st.id === currentStudent.id ? 'bg-blue-50/80 font-semibold text-blue-700' : 'text-slate-700'}`}
                      >
                        <div className="flex items-center gap-2">
                          <img src={st.avatarUrl} alt="" className="w-6 h-6 rounded-full object-cover" />
                          <span>{st.name} ({st.grade}/{st.room} เลขที่ {st.number})</span>
                        </div>
                        <span className="font-bold">{st.score} คะแนน</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab Switch: เพิ่มคะแนน vs หักคะแนน */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl">
            <button
              id="tab-positive-points"
              onClick={() => setActiveTab('positive')}
              className={`py-2 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'positive'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>เพิ่มคะแนน</span>
            </button>

            <button
              id="tab-negative-points"
              onClick={() => setActiveTab('negative')}
              className={`py-2 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'negative'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Minus className="w-4 h-4" />
              <span>หักคะแนน</span>
            </button>
          </div>

          {/* Behavior List */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">
              {activeTab === 'positive' ? 'เลือกพฤติกรรมที่ต้องการให้คะแนน' : 'เลือกพฤติกรรมที่ต้องการหักคะแนน'}
            </label>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {filteredBehaviors.map((item) => {
                const isSelected = selectedBehavior?.id === item.id;
                return (
                  <div
                    key={item.id}
                    id={`behavior-item-${item.id}`}
                    onClick={() => setSelectedBehavior(item)}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? activeTab === 'positive'
                          ? 'bg-emerald-50/70 border-emerald-500 shadow-xs'
                          : 'bg-rose-50/70 border-rose-500 shadow-xs'
                        : 'bg-white border-slate-200/80 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? activeTab === 'positive'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {getBehaviorIcon(item.icon, 'w-4 h-4')}
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${isSelected ? 'text-slate-900' : 'text-slate-800'}`}>
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="text-xs text-slate-400">{item.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold px-2.5 py-1 rounded-xl ${
                          item.points > 0
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {item.points > 0 ? `+${item.points}` : item.points}
                      </span>
                      {isSelected && (
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            activeTab === 'positive' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Note input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              หมายเหตุ (ถ้ามี)
            </label>
            <input
              id="behavior-note-input"
              type="text"
              placeholder="ระบุรายละเอียดเพิ่มเติม เช่น ช่วยเหลือเพื่อนที่ไม่เข้าใจการบ้าน..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="p-5 border-t border-slate-100 bg-slate-50/50">
          <button
            id="submit-record-score-btn"
            onClick={handleSave}
            disabled={!currentStudent || !selectedBehavior}
            className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'positive'
                ? 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 shadow-emerald-500/25'
                : 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 shadow-rose-500/25'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>
              บันทึกคะแนน {selectedBehavior ? (selectedBehavior.points > 0 ? `+${selectedBehavior.points}` : selectedBehavior.points) : ''}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
