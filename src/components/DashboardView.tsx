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
  BarChart2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getBehaviorLevel } from '../utils/thaiDate';

export const DashboardView: React.FC = () => {
  const {
    students,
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

  // Students needing attention (< 50 or lowest scores)
  const attentionStudents = [...students]
    .filter(s => s.score < 55)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  // Monthly trend mock data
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
    // score 0 to 100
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
        {/* Total Students */}
        <div
          id="stat-total-students"
          onClick={() => setActiveTab('students')}
          className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-slate-500">นักเรียนทั้งหมด</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              {totalStudents}
            </span>
            <span className="text-xs md:text-sm text-slate-500 font-medium">คน</span>
          </div>
          <div className="mt-2 text-xs text-blue-600 font-medium flex items-center gap-1">
            <span>ดูรายชื่อทั้งหมด</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* School Average Score */}
        <div
          id="stat-avg-score"
          onClick={() => setActiveTab('reports')}
          className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-slate-500">คะแนนเฉลี่ยรวม</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              {avgScore}
            </span>
            <span className="text-xs md:text-sm text-slate-500 font-medium">คะแนน</span>
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-medium flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+2.4 จากเดือนก่อน</span>
          </div>
        </div>

        {/* Outstanding Students */}
        <div
          id="stat-outstanding"
          onClick={() => setActiveTab('reports')}
          className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-amber-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-slate-500">นักเรียนดีเด่น</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              {outstandingCount}
            </span>
            <span className="text-xs md:text-sm text-slate-500 font-medium">คน</span>
          </div>
          <div className="mt-2 text-xs text-amber-600 font-medium flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>คะแนน ≥ 80 คะแนน</span>
          </div>
        </div>

        {/* Needs Attention */}
        <div
          id="stat-needs-attention"
          onClick={() => setActiveTab('alerts')}
          className="bg-white p-4 md:p-5 rounded-2xl border border-rose-100 shadow-xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs md:text-sm font-medium text-slate-500">ต้องติดตาม</span>
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold text-rose-600 tracking-tight">
              {needAttentionCount}
            </span>
            <span className="text-xs md:text-sm text-slate-500 font-medium">คน</span>
          </div>
          <div className="mt-2 text-xs text-rose-600 font-medium flex items-center gap-1">
            <span>คะแนน &lt; 50 คะแนน</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>

      {/* Main Score Trend Chart Card */}
      <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-800 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-600" />
              <span>สถิติคะแนนเฉลี่ยรายเดือน</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              แนวโน้มคะแนนความประพฤติเฉลี่ยของโรงเรียน
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              id="chart-range-select"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '6months' | 'year')}
              className="text-xs font-medium bg-slate-100 hover:bg-slate-200/70 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-700 focus:outline-none"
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
              {/* SVG Curve Line & Area Chart */}
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-48 md:h-56">
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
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
                        stroke="#f1f5f9"
                        strokeDasharray={score === 50 ? '3 3' : undefined}
                        strokeWidth={score === 50 ? 1.5 : 1}
                      />
                      <text
                        x={paddingX - 10}
                        y={y + 4}
                        fontSize="10"
                        fill="#94a3b8"
                        textAnchor="end"
                        fontFamily="Prompt, sans-serif"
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
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Data Points */}
                {points.map((p, i) => (
                  <g key={i} className="group cursor-pointer">
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="5"
                      fill="#ffffff"
                      stroke="#2563eb"
                      strokeWidth="2.5"
                      className="transition-all hover:r-7"
                    />
                    <text
                      x={p.x}
                      y={p.y - 10}
                      fontSize="10"
                      fontWeight="bold"
                      fill="#1e40af"
                      textAnchor="middle"
                      fontFamily="Prompt, sans-serif"
                    >
                      {p.score}
                    </text>
                    {/* Month Label */}
                    <text
                      x={p.x}
                      y={chartHeight - 6}
                      fontSize="11"
                      fill="#64748b"
                      textAnchor="middle"
                      fontFamily="Prompt, sans-serif"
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

      {/* Bottom Two Lists (Leaderboard & Needs Attention) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Scoring Students (นักเรียนคะแนนสูงสุด) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <h4 className="font-bold text-base text-slate-800 flex items-center gap-2">
                <span className="text-amber-500 text-lg">🏆</span>
                <span>นักเรียนคะแนนสูงสุด</span>
              </h4>
              <button
                onClick={() => setActiveTab('reports')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {topScorers.map((student, idx) => {
                const badgeIcons = ['🥇', '🥈', '🥉'];
                const rankNumber = idx + 1;
                return (
                  <div
                    key={student.id}
                    onClick={() => openProfileModal(student)}
                    className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center text-lg">{badgeIcons[idx] || rankNumber}</span>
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

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="text-right">
                        <span className="text-base font-bold text-slate-800">
                          {student.score}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">คะแนน</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ดีมาก
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Needs Attention (นักเรียนที่ต้องติดตาม) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <h4 className="font-bold text-base text-slate-800 flex items-center gap-2">
                <span className="text-rose-500 text-lg">⚠️</span>
                <span>นักเรียนที่ต้องติดตาม</span>
              </h4>
              <button
                onClick={() => setActiveTab('alerts')}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {attentionStudents.length > 0 ? (
                attentionStudents.map((student) => {
                  const levelInfo = getBehaviorLevel(student.score);
                  return (
                    <div
                      key={student.id}
                      onClick={() => openProfileModal(student)}
                      className="py-3 flex items-center justify-between gap-3 hover:bg-rose-50/50 px-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={student.avatarUrl}
                          alt={student.name}
                          className="w-10 h-10 rounded-full object-cover border border-rose-200 shrink-0"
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

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="text-base font-bold text-rose-600">
                            {student.score}
                          </span>
                          <span className="text-xs text-slate-500 ml-1">คะแนน</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${levelInfo.badgeClass}`}>
                          {levelInfo.level}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-6 text-center text-slate-400 text-sm">
                  ไม่มีนักเรียนที่ต้องติดตามในขณะนี้
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Footer Buttons matching user's proposed mockup */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          id="dashboard-record-btn"
          onClick={() => openRecordModal()}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ บันทึกพฤติกรรม</span>
        </button>

        <button
          id="dashboard-report-btn"
          onClick={() => setActiveTab('reports')}
          className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm rounded-xl shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>ดูรายงาน</span>
        </button>
      </div>
    </div>
  );
};
