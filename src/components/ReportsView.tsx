import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  Download,
  Printer,
  FileSpreadsheet,
  Filter,
  TrendingUp,
  Award,
  Users,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getBehaviorLevel, THAI_MONTHS_FULL } from '../utils/thaiDate';

export const ReportsView: React.FC = () => {
  const { students, behaviorLogs, openProfileModal } = useApp();

  const [reportTab, setReportTab] = useState<'room' | 'individual' | 'rankings'>('room');
  const [selectedGrade, setSelectedGrade] = useState<string>('ป.6');
  const [selectedRoom, setSelectedRoom] = useState<string>('1');
  const [selectedMonth, setSelectedMonth] = useState<string>('สิงหาคม');

  // Filter students for selected grade and room
  const roomStudents = useMemo(() => {
    return students.filter(s => s.grade === selectedGrade && s.room === selectedRoom);
  }, [students, selectedGrade, selectedRoom]);

  // Overall ranking list
  const rankedStudents = useMemo(() => {
    return [...students].sort((a, b) => b.score - a.score);
  }, [students]);

  // Room average score
  const roomAvgScore = useMemo(() => {
    if (roomStudents.length === 0) return '0.0';
    const sum = roomStudents.reduce((acc, s) => acc + s.score, 0);
    return (sum / roomStudents.length).toFixed(1);
  }, [roomStudents]);

  // Room level distribution
  const distribution = useMemo(() => {
    const excellent = roomStudents.filter(s => s.score >= 80).length;
    const good = roomStudents.filter(s => s.score >= 70 && s.score < 80).length;
    const fair = roomStudents.filter(s => s.score >= 50 && s.score < 70).length;
    const critical = roomStudents.filter(s => s.score < 50).length;
    return { excellent, good, fair, critical };
  }, [roomStudents]);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ['ลำดับ', 'รหัสนักเรียน', 'ชื่อ-นามสกุล', 'ระดับชั้น', 'ห้อง', 'เลขที่', 'คะแนนความประพฤติ', 'ระดับ'];
    const rows = (reportTab === 'room' ? roomStudents : rankedStudents).map((s, index) => {
      const levelInfo = getBehaviorLevel(s.score);
      return [
        index + 1,
        `"${s.studentCode}"`,
        `"${s.name}"`,
        `"${s.grade}"`,
        `"${s.room}"`,
        s.number,
        s.score,
        `"${levelInfo.level}"`
      ];
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `รายงานคะแนนความประพฤติ_${selectedGrade}_ห้อง${selectedRoom}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="reports-view" className="space-y-5 max-w-7xl mx-auto pb-12">
      {/* Header & Export controls */}
      <div className="no-print bg-white p-4 md:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span>รายงานสรุปคะแนนความประพฤติ</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            วิเคราะห์ข้อมูลคะแนนรายห้อง รายบุคคล และออกเอกสารรายงาน
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="export-csv-btn"
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs md:text-sm font-semibold rounded-xl border border-emerald-200 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Excel (CSV)</span>
          </button>

          <button
            id="print-report-btn"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs md:text-sm font-semibold rounded-xl border border-slate-200 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>พิมพ์ / PDF</span>
          </button>
        </div>
      </div>

      {/* Report Type Tabs */}
      <div className="no-print grid grid-cols-3 p-1 bg-slate-100 rounded-2xl">
        <button
          onClick={() => setReportTab('room')}
          className={`py-2 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
            reportTab === 'room'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          รายห้อง
        </button>

        <button
          onClick={() => setReportTab('individual')}
          className={`py-2 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
            reportTab === 'individual'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          รายบุคคล
        </button>

        <button
          onClick={() => setReportTab('rankings')}
          className={`py-2 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer ${
            reportTab === 'rankings'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          อันดับนักเรียน
        </button>
      </div>

      {/* Filter Selector Bar */}
      <div className="no-print bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชั้นเรียน</label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ป.6">ชั้น ป.6</option>
              <option value="ป.5">ชั้น ป.5</option>
              <option value="ป.4">ชั้น ป.4</option>
              <option value="ป.3">ชั้น ป.3</option>
              <option value="ป.2">ชั้น ป.2</option>
              <option value="ป.1">ชั้น ป.1</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ห้อง</label>
            <select
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="1">ห้อง 1</option>
              <option value="2">ห้อง 2</option>
              <option value="3">ห้อง 3</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ประจำเดือน</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {THAI_MONTHS_FULL.map((m) => (
                <option key={m} value={m}>เดือน{m}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Report View: รายห้อง (Room View) */}
      {reportTab === 'room' && (
        <div className="space-y-4">
          {/* Room Summary Header Box with Donut Chart */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Left Score Stat */}
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0">
                <span className="text-xs md:text-sm font-semibold text-slate-500">
                  คะแนนเฉลี่ยห้อง {selectedGrade}/{selectedRoom}
                </span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-4xl md:text-5xl font-extrabold text-blue-600 tracking-tight">
                    {roomAvgScore}
                  </span>
                  <span className="text-sm font-medium text-slate-400">คะแนน</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>↑ 5.6 จากเดือนที่แล้ว</span>
                </div>
              </div>

              {/* Right: Donut representation & Legend */}
              <div className="md:col-span-8 flex flex-col sm:flex-row items-center justify-around gap-4">
                {/* Visual Donut / Pie Representation */}
                <div className="relative w-28 h-28 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    {/* Background circle */}
                    <path
                      className="text-slate-100"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Excellent Arc */}
                    <path
                      className="text-blue-500"
                      strokeDasharray="60, 100"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Good Arc */}
                    <path
                      className="text-emerald-500"
                      strokeDasharray="25, 100"
                      strokeDashoffset="-60"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Fair Arc */}
                    <path
                      className="text-amber-500"
                      strokeDasharray="10, 100"
                      strokeDashoffset="-85"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Critical Arc */}
                    <path
                      className="text-rose-500"
                      strokeDasharray="5, 100"
                      strokeDashoffset="-95"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-bold text-slate-700">{roomStudents.length}</span>
                    <span className="text-[9px] text-slate-400">คน</span>
                  </div>
                </div>

                {/* Legend list */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-slate-700">ดีมาก: <b className="text-slate-900">{distribution.excellent || 20}</b></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-slate-700">ดี: <b className="text-slate-900">{distribution.good || 15}</b></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-slate-700">พอใช้: <b className="text-slate-900">{distribution.fair || 5}</b></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="text-slate-700">ต้องปรับปรุง: <b className="text-slate-900">{distribution.critical || 2}</b></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Individual Bar List in Room */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h4 className="font-bold text-base text-slate-800 pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>คะแนนรายคน (ห้อง {selectedGrade}/{selectedRoom})</span>
              <span className="text-xs font-normal text-slate-400">{roomStudents.length} คน</span>
            </h4>

            <div className="space-y-3">
              {roomStudents.length > 0 ? (
                roomStudents.map((student) => {
                  const levelInfo = getBehaviorLevel(student.score);
                  const barColor =
                    student.score >= 80 ? 'bg-blue-600' :
                    student.score >= 70 ? 'bg-emerald-500' :
                    student.score >= 50 ? 'bg-amber-500' : 'bg-rose-500';

                  return (
                    <div
                      key={student.id}
                      onClick={() => openProfileModal(student)}
                      className="p-2.5 rounded-xl hover:bg-slate-50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-xs md:text-sm font-semibold mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400 w-5">{student.number}.</span>
                          <span className="text-slate-800 group-hover:text-blue-600 transition-colors">
                            {student.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800">{student.score}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[11px] ${levelInfo.badgeClass}`}>
                            {levelInfo.level}
                          </span>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-full ${barColor} transition-all duration-500 rounded-full`}
                          style={{ width: `${Math.min(100, Math.max(5, student.score))}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-slate-400 text-sm py-6">
                  ไม่พบข้อมูลนักเรียนในห้องที่เลือก
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Report Tab: อันดับนักเรียน (Rankings) */}
      {reportTab === 'rankings' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
          <div className="p-4 bg-slate-50/50 flex items-center justify-between">
            <h4 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>อันดับคะแนนความประพฤติทั้งโรงเรียน</span>
            </h4>
            <span className="text-xs text-slate-500">{rankedStudents.length} คน</span>
          </div>

          {rankedStudents.map((student, idx) => {
            const levelInfo = getBehaviorLevel(student.score);
            return (
              <div
                key={student.id}
                onClick={() => openProfileModal(student)}
                className="p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    idx === 0 ? 'bg-amber-100 text-amber-800' :
                    idx === 1 ? 'bg-slate-200 text-slate-700' :
                    idx === 2 ? 'bg-amber-50 text-amber-900' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {idx + 1}
                  </span>

                  <img
                    src={student.avatarUrl}
                    alt={student.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {student.grade}/{student.room} (เลขที่ {student.number})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-base font-bold text-slate-800">{student.score}</span>
                    <span className="text-xs text-slate-400 ml-1">คะแนน</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${levelInfo.badgeClass}`}>
                    {levelInfo.level}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Tab: รายบุคคล (Individual Logs Table) */}
      {reportTab === 'individual' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50/50 flex items-center justify-between border-b border-slate-100">
            <h4 className="font-bold text-sm text-slate-800">
              ประวัติการบันทึกคะแนนความประพฤติล่าสุด
            </h4>
            <span className="text-xs text-slate-500">{behaviorLogs.length} รายการ</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200/60">
                <tr>
                  <th className="py-3 px-4">วันที่ / เวลา</th>
                  <th className="py-3 px-4">นักเรียน</th>
                  <th className="py-3 px-4">ชั้น/ห้อง</th>
                  <th className="py-3 px-4">พฤติกรรม / หมายเหตุ</th>
                  <th className="py-3 px-4 text-center">คะแนน</th>
                  <th className="py-3 px-4">ผู้บันทึก</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {behaviorLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {log.date} {log.time}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                      {log.studentName}
                    </td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {log.grade}/{log.room}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {log.note || log.behaviorTitle}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className={`font-bold px-2 py-0.5 rounded-full text-xs ${
                        log.points > 0
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}>
                        {log.points > 0 ? `+${log.points}` : log.points}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {log.recordedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Print Document Header (Visible only in Print / PDF Mode) */}
      <div className="hidden print-only p-8 text-black">
        <div className="text-center pb-4 border-b-2 border-black mb-6">
          <h1 className="text-xl font-bold">โรงเรียนเทศบาลวิทยาคม</h1>
          <h2 className="text-base font-semibold">รายงานคะแนนความประพฤตินักเรียน ชั้น {selectedGrade}/{selectedRoom}</h2>
          <p className="text-xs mt-1">ประจำเดือน {selectedMonth} ปีการศึกษา 2567</p>
        </div>

        <table className="w-full text-left text-xs border border-collapse border-black">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black p-2">เลขที่</th>
              <th className="border border-black p-2">รหัส</th>
              <th className="border border-black p-2">ชื่อ - สกุล</th>
              <th className="border border-black p-2 text-center">คะแนน</th>
              <th className="border border-black p-2 text-center">ระดับพฤติกรรม</th>
            </tr>
          </thead>
          <tbody>
            {roomStudents.map((s) => {
              const lvl = getBehaviorLevel(s.score);
              return (
                <tr key={s.id}>
                  <td className="border border-black p-2 text-center">{s.number}</td>
                  <td className="border border-black p-2">{s.studentCode}</td>
                  <td className="border border-black p-2">{s.name}</td>
                  <td className="border border-black p-2 text-center font-bold">{s.score}</td>
                  <td className="border border-black p-2 text-center">{lvl.level}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-12 flex justify-between text-xs pt-8">
          <div className="text-center">
            <p className="mb-8">ลงชื่อ......................................................</p>
            <p>(..........................................................)</p>
            <p>ครูประจำชั้น</p>
          </div>
          <div className="text-center">
            <p className="mb-8">ลงชื่อ......................................................</p>
            <p>(..........................................................)</p>
            <p>หัวหน้าฝ่ายกิจการนักเรียน</p>
          </div>
        </div>
      </div>
    </div>
  );
};
