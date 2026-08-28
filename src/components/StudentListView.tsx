import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Filter,
  UserPlus,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Student } from '../types';
import { getBehaviorLevel } from '../utils/thaiDate';

export const StudentListView: React.FC = () => {
  const {
    students,
    openRecordModal,
    openProfileModal,
    addStudent
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedRoom, setSelectedRoom] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);

  // New Student Form state
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentCode, setNewStudentCode] = useState('');
  const [newGrade, setNewGrade] = useState('ป.6');
  const [newRoom, setNewRoom] = useState('1');
  const [newNumber, setNewNumber] = useState<number>(1);
  const [newGender, setNewGender] = useState<'male' | 'female'>('male');
  const [newParentPhone, setNewParentPhone] = useState('');

  // Extract unique grades and rooms
  const grades = useMemo(() => {
    const set = new Set(students.map(s => s.grade));
    return ['all', ...Array.from(set).sort()];
  }, [students]);

  const rooms = useMemo(() => {
    const set = new Set(students.map(s => s.room));
    return ['all', ...Array.from(set).sort()];
  }, [students]);

  // Filtered students
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      // Grade filter
      if (selectedGrade !== 'all' && student.grade !== selectedGrade) {
        return false;
      }
      // Room filter
      if (selectedRoom !== 'all' && student.room !== selectedRoom) {
        return false;
      }
      // Level filter
      if (selectedLevel !== 'all') {
        const levelInfo = getBehaviorLevel(student.score);
        if (levelInfo.level !== selectedLevel) {
          return false;
        }
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = student.name.toLowerCase().includes(q);
        const matchesCode = student.studentCode.includes(q);
        const matchesNum = student.number.toString() === q;
        if (!matchesName && !matchesCode && !matchesNum) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      // Sort by grade, room, number
      if (a.grade !== b.grade) return a.grade.localeCompare(b.grade);
      if (a.room !== b.room) return a.room.localeCompare(b.room);
      return a.number - b.number;
    });
  }, [students, selectedGrade, selectedRoom, selectedLevel, searchQuery]);

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const avatarsMale = [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
    ];
    const avatarsFemale = [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    ];
    const avatarList = newGender === 'male' ? avatarsMale : avatarsFemale;
    const avatarUrl = avatarList[Math.floor(Math.random() * avatarList.length)];

    addStudent({
      name: newStudentName.trim(),
      studentCode: newStudentCode.trim() || `${Math.floor(10000 + Math.random() * 90000)}`,
      grade: newGrade,
      room: newRoom,
      number: Number(newNumber) || 1,
      score: 100, // start with 100
      gender: newGender,
      avatarUrl,
      parentPhone: newParentPhone.trim() || '08x-xxx-xxxx',
      advisorTeacher: 'ครูปอ'
    });

    // Reset form
    setNewStudentName('');
    setNewStudentCode('');
    setNewNumber(1);
    setNewParentPhone('');
    setIsAddStudentModalOpen(false);
  };

  return (
    <div id="student-list-view" className="space-y-5 max-w-7xl mx-auto pb-12">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 md:p-5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <span>ทะเบียนรายชื่อนักเรียน</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
              {filteredStudents.length} คน
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            ค้นหา ตรวจสอบคะแนนความประพฤติ และเปิดดูประวัติไทม์ไลน์รายบุคคล
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="add-student-btn"
            onClick={() => setIsAddStudentModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs md:text-sm font-semibold rounded-xl shadow-xs shadow-blue-500/20 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ เพิ่มนักเรียน</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar matching mockup */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Grade Dropdown */}
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชั้นเรียน</label>
            <select
              id="filter-grade"
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="all">ทุกชั้นเรียน</option>
              <option value="ป.6">ชั้น ป.6</option>
              <option value="ป.5">ชั้น ป.5</option>
              <option value="ป.4">ชั้น ป.4</option>
              <option value="ป.3">ชั้น ป.3</option>
              <option value="ป.2">ชั้น ป.2</option>
              <option value="ป.1">ชั้น ป.1</option>
            </select>
          </div>

          {/* Room Dropdown */}
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">ห้อง</label>
            <select
              id="filter-room"
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="all">ทุกห้อง</option>
              <option value="1">ห้อง 1</option>
              <option value="2">ห้อง 2</option>
              <option value="3">ห้อง 3</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="sm:col-span-6">
            <label className="block text-xs font-semibold text-slate-600 mb-1">ค้นหา</label>
            <div className="relative">
              <input
                id="search-student-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อ, รหัสนักเรียน, หรือเลขที่..."
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Level Quick Filter Badges */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1">
          <span className="text-xs font-semibold text-slate-500 mr-1 shrink-0">ระดับ:</span>
          {[
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'ดีมาก', label: '🟢 ดีมาก (≥80)' },
            { id: 'ดี', label: '🟢 ดี (70-79)' },
            { id: 'พอใช้', label: '🟡 พอใช้ (50-69)' },
            { id: 'ต้องติดตาม', label: '🔴 ต้องติดตาม (<50)' }
          ].map(lvl => (
            <button
              key={lvl.id}
              onClick={() => setSelectedLevel(lvl.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                selectedLevel === lvl.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Student List Cards */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => {
            const levelInfo = getBehaviorLevel(student.score);
            return (
              <div
                key={student.id}
                id={`student-row-${student.id}`}
                className="p-3.5 md:p-4 flex items-center justify-between gap-3 hover:bg-slate-50/90 transition-colors group cursor-pointer"
                onClick={() => openProfileModal(student)}
              >
                {/* Left: Avatar, Name & Info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative shrink-0">
                    <img
                      src={student.avatarUrl}
                      alt={student.name}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${levelInfo.dotColor}`}
                      title={levelInfo.level}
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm md:text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors truncate">
                        {student.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span className="font-medium bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">
                        {student.grade}/{student.room}
                      </span>
                      <span>เลขที่ {student.number}</span>
                      <span className="hidden md:inline text-slate-300">•</span>
                      <span className="hidden md:inline text-slate-400">รหัส {student.studentCode}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Score, Level Badge & Quick Actions */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className={`text-lg md:text-xl font-bold ${student.score < 50 ? 'text-rose-600' : 'text-slate-800'}`}>
                        {student.score}
                      </span>
                      <span className="text-xs text-slate-400">คะแนน</span>
                    </div>
                  </div>

                  {/* Level Pill */}
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${levelInfo.badgeClass}`}>
                    {levelInfo.level}
                  </span>

                  {/* Quick Action: Record points button */}
                  <button
                    id={`quick-record-${student.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openRecordModal(student);
                    }}
                    className="p-2 rounded-xl text-blue-600 hover:bg-blue-50 border border-blue-200/60 hover:border-blue-300 transition-all ml-1 cursor-pointer"
                    title="บันทึกคะแนน"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center">
            <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-2" />
            <p className="text-base font-semibold text-slate-600">ไม่พบข้อมูลนักเรียน</p>
            <p className="text-xs text-slate-400 mt-1">
              ลองปรับเปลี่ยนคำค้นหาหรือเงื่อนไขตัวกรอง
            </p>
          </div>
        )}
      </div>

      {/* Modal: Add New Student */}
      {isAddStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" />
                <span>เพิ่มนักเรียนใหม่</span>
              </h3>
              <button
                onClick={() => setIsAddStudentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateStudent} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  คำนำหน้าและชื่อ-นามสกุล *
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ด.ช.ธนกฤต แสนดี"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">เพศ</label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as 'male' | 'female')}
                    className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="male">ชาย</option>
                    <option value="female">หญิง</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">รหัสนักเรียน</label>
                  <input
                    type="text"
                    placeholder="เช่น 60120"
                    value={newStudentCode}
                    onChange={(e) => setNewStudentCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ระดับชั้น</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="ป.1">ป.1</option>
                    <option value="ป.2">ป.2</option>
                    <option value="ป.3">ป.3</option>
                    <option value="ป.4">ป.4</option>
                    <option value="ป.5">ป.5</option>
                    <option value="ป.6">ป.6</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">ห้อง</label>
                  <select
                    value={newRoom}
                    onChange={(e) => setNewRoom(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">เลขที่</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={newNumber}
                    onChange={(e) => setNewNumber(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">เบอร์โทรผู้ปกครอง</label>
                <input
                  type="tel"
                  placeholder="เช่น 081-234-5678"
                  value={newParentPhone}
                  onChange={(e) => setNewParentPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-sm rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddStudentModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs cursor-pointer"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
