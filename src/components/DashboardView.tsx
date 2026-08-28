import React, { useState } from 'react';
import {
  Users,
  Award,
  AlertTriangle,
  TrendingUp,
  Plus,
  FileText,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  BarChart2,
  Clock,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getBehaviorLevel } from '../utils/thaiDate';

export const DashboardView: React.FC = () => {
  const {
    students,
    behaviorLogs,
    openRecordModal,
    openProfileModal,
    setActiveTab
  } = useApp();

  const [timeRange, setTimeRange] = useState<'6months' | 'year'>('6months');

  // Compute live stats
  const totalStudents = students.length > 0 ? students.length : 428;
  const avgScore =
    students.length > 0
      ? (students.reduce((acc, s) => acc + s.score, 0) / students.length).toFixed(1)
      : '86.5';
  const outstandingCount = students.filter(s => s.score >= 80).length;
  const needAttentionCount = students.filter(s => s.score < 50).length;

  // Top 3 highest scorers
  const topScorers = [...students].sort((a, b) => b.score - a.score).slice(0, 3);

  // Critical student needing attention
  const criticalStudent = [...students]
    .filter(s => s.score < 50)
    .sort((a, b) => a.score - b.score)[0] || students.find(s => s.score < 60) || students[0];

  // Recent logs
  const recentLogs = behaviorLogs.slice(0, 4);

  // Monthly trend data
  const monthlyData = [
    { month: 'พ.ค.', score: 50 },
    { month: 'มิ.ย.', score: 65 },
    { month: 'ก.ค.', score: 63 },
    { month: 'ส.ค.', score: 75 },
    { month: 'ก.ย.', score: 62 },
    { month: 'ต.ค.', score: 70 },
  ];

  // SVG Chart sizing & calculations
  const chartHeight = 160;
  const chartWidth = 500;
  const paddingX = 40;
  const paddingY = 25;
  const plotWidth = chartWidth - paddingX * 2;
  const plotHeight = chartHeight - paddingY * 2;

  const points = monthlyData.map((d, index) => {
    const x = paddingX + (index / (monthlyData.length - 1)) * plotWidth;
    const y = chartHeight - paddingY - (d.score / 100) * plotHeight;
    return { ...d, x, y };
  });

  const pathD = points.reduce((acc, p, index) => {
    return index === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`;

  return (
    <div id="dashboard-view" className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students */}
        <div
          id="stat-total-students"
          onClick={() => setActiveTab('students')}
          className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">นักเรียนทั้งหมด</span>
            <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-xs font-bold">เทอม 1/67</span>
          </div>
          <div className="my-3">
            <h3 className="text-3xl font-bold text-gray-800 tracking-tight">
              {totalStudents} <span className="text-sm font-normal text-gray-500">คน</span>
            </h3>
          </div>
          <div className="text-xs text-blue-600 font-medium flex items-center gap-1">
            <span>ดูรายชื่อทั้งหมด</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* School Average Score */}
        <div
          id="stat-avg-score"
          onClick={() => setActiveTab('reports')}
          className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">คะแนนเฉลี่ย</span>
            <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-bold">+2.4</span>
          </div>
          <div className="my-3">
            <h3 className="text-3xl font-bold text-gray-800 tracking-tight">
              {avgScore} <span className="text-sm font-normal text-gray-500">/ 100</span>
            </h3>
          </div>
          <div className="text-xs text-green-600 font-medium flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>ดีขึ้นจากเดือนก่อน</span>
          </div>
        </div>

        {/* Outstanding Students / Improvement */}
        <div
          id="stat-outstanding"
          onClick={() => setActiveTab('reports')}
          className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs hover:shadow-md hover:border-amber-300 transition-all cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">นักเรียนดีเด่น</span>
            <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-xs font-bold">≥ 80 คะแนน</span>
          </div>
          <div className="my-3">
            <h3 className="text-3xl font-bold text-gray-800 tracking-tight">
              {outstandingCount} <span className="text-sm font-normal text-gray-500">คน</span>
            </h3>
          </div>
          <div className="text-xs text-amber-600 font-medium flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>พฤติกรรมยอดเยี่ยม</span>
          </div>
        </div>

        {/* Needs Attention Special Border */}
        <div
          id="stat-needs-attention"
          onClick={() => setActiveTab('alerts')}
          className="bg-white p-5 rounded-xl border border-gray-200 border-l-4 border-l-red-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-red-600 text-xs font-bold uppercase tracking-wider">ต้องติดตามพิเศษ</span>
            <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded text-xs font-bold">&lt; 50 คะแนน</span>
          </div>
          <div className="my-3">
            <h3 className="text-3xl font-bold text-red-600 tracking-tight">
              {needAttentionCount} <span className="text-sm font-normal text-red-400">คน</span>
            </h3>
          </div>
          <div className="text-xs text-red-600 font-bold flex items-center gap-1">
            <span>แจ้งเตือนผู้ปกครอง</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Main Grid: Left 8-col & Right 4-col */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Trend Chart & Recent Timeline */}
        <div className="lg:col-span-8 space-y-6">
          {/* Trend Chart Card */}
          <div className="bg-white p-5 md:p-6 rounded-xl border border-gray-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
              <div>
                <h3 className="font-bold text-base md:text-lg text-gray-800 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-blue-600" />
                  <span>สถิติคะแนนเฉลี่ยรายเดือน</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  แนวโน้มคะแนนความประพฤติเฉลี่ยของโรงเรียน
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  id="chart-range-select"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as '6months' | 'year')}
                  className="text-xs font-medium bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 focus:outline-none cursor-pointer"
                >
                  <option value="6months">6 เดือนล่าสุด</option>
                  <option value="year">ตลอดปีการศึกษา</option>
                </select>
              </div>
            </div>

            {/* Line Chart Graphic */}
            <div className="mt-4 w-full overflow-x-auto">
              <div className="min-w-[450px]">
                <div className="relative">
                  <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-48 md:h-56">
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Grid Lines */}
                    {[0, 25, 50, 75, 100].map((score) => {
                      const y = chartHeight - paddingY - (score / 100) * plotHeight;
                      return (
                        <g key={score}>
                          <line
                            x1={paddingX}
                            y1={y}
                            x2={chartWidth - paddingX}
                            y2={y}
                            stroke="#f3f4f6"
                            strokeDasharray={score === 50 ? '3 3' : undefined}
                            strokeWidth={score === 50 ? 1.5 : 1}
                          />
                          <text
                            x={paddingX - 10}
                            y={y + 4}
                            fontSize="10"
                            fill="#9ca3af"
                            textAnchor="end"
                            fontFamily="sans-serif"
                          >
                            {score}
                          </text>
                        </g>
                      );
                    })}

                    {/* Area fill */}
                    <path d={areaD} fill="url(#scoreGradient)" />

                    {/* Line path */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data Points */}
                    {points.map((p, i) => (
                      <g key={i} className="group cursor-pointer">
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="4.5"
                          fill="#ffffff"
                          stroke="#2563eb"
                          strokeWidth="2.5"
                        />
                        <text
                          x={p.x}
                          y={p.y - 10}
                          fontSize="10"
                          fontWeight="bold"
                          fill="#1d4ed8"
                          textAnchor="middle"
                        >
                          {p.score}
                        </text>
                        <text
                          x={p.x}
                          y={chartHeight - 6}
                          fontSize="11"
                          fill="#6b7280"
                          textAnchor="middle"
                        >
                          {p.month}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline ล่าสุด Card */}
          <div className="bg-white p-5 md:p-6 rounded-xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h4 className="font-bold text-base text-gray-800 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>ประวัติบันทึกล่าสุด</span>
              </h4>
              <button
                onClick={() => setActiveTab('reports')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="divide-y divide-gray-100 mt-2">
              {recentLogs.map((log) => {
                const isPositive = log.points > 0;
                return (
                  <div
                    key={log.id}
                    className="py-3 flex items-center justify-between gap-3 hover:bg-gray-50/80 px-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center min-w-[34px] py-1 px-2 rounded text-xs font-bold ${
                          isPositive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {isPositive ? `+${log.points}` : log.points}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {log.studentName} ({log.grade}/{log.room})
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {log.behaviorTitle} {log.note ? `• ${log.note}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs font-mono text-gray-500">{log.date}</p>
                      <p className="text-[10px] text-gray-400">{log.time || '10:30 น.'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Leaderboard & Critical Alert */}
        <div className="lg:col-span-4 space-y-6">
          {/* Top Scoring Students (Leaderboard) */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
              <h4 className="font-bold text-base text-gray-800 flex items-center gap-2">
                <span>🏆</span>
                <span>นักเรียนคะแนนสูงสุด</span>
              </h4>
              <button
                onClick={() => setActiveTab('reports')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="divide-y divide-gray-100 mt-2">
              {topScorers.map((student, idx) => {
                const rankColors = [
                  'bg-yellow-400 text-white',
                  'bg-gray-300 text-gray-800',
                  'bg-amber-600 text-white'
                ];
                return (
                  <div
                    key={student.id}
                    onClick={() => openProfileModal(student)}
                    className="py-3 flex items-center justify-between gap-3 hover:bg-gray-50/80 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${rankColors[idx] || 'bg-gray-100 text-gray-600'}`}>
                        {idx + 1}
                      </span>
                      <img
                        src={student.avatarUrl}
                        alt={student.name}
                        className="w-9 h-9 rounded-full object-cover border border-gray-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {student.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {student.grade}/{student.room} เลขที่ {student.number}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-base font-bold text-blue-600">
                        {student.score}
                      </span>
                      <span className="text-xs text-gray-400 ml-1">คะแนน</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Critical Alert Card (การแจ้งเตือนด่วน) */}
          <div className="bg-[#FFF1F2] rounded-xl border border-red-100 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm text-red-900 flex items-center gap-1.5">
                <span>⚠️</span>
                <span>การแจ้งเตือนด่วน</span>
              </h4>
              <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                CRITICAL
              </span>
            </div>

            {criticalStudent && (
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={criticalStudent.avatarUrl}
                    alt={criticalStudent.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-red-200 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {criticalStudent.name}
                    </p>
                    <p className="text-xs text-gray-600">
                      {criticalStudent.grade}/{criticalStudent.room} เลขที่ {criticalStudent.number}
                    </p>
                    <p className="text-xs text-red-700 font-semibold mt-1">
                      คะแนนคงเหลือ: {criticalStudent.score} คะแนน (ต่ำกว่าเกณฑ์)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => openProfileModal(criticalStudent)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-3 rounded shadow-xs text-center transition-colors cursor-pointer"
                  >
                    ติดตามพฤติกรรม
                  </button>
                  <button
                    onClick={() => setActiveTab('alerts')}
                    className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold py-2 px-3 rounded shadow-xs text-center transition-colors cursor-pointer"
                  >
                    ดูทั้งหมด
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Action Footer Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
        <button
          id="dashboard-record-btn"
          onClick={() => openRecordModal()}
          className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ บันทึกพฤติกรรม</span>
        </button>

        <button
          id="dashboard-report-btn"
          onClick={() => setActiveTab('reports')}
          className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-medium text-sm rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>ดูรายงาน</span>
        </button>
      </div>
    </div>
  );
};
