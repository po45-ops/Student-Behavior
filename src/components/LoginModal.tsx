import React, { useState } from 'react';
import {
  GraduationCap,
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  X,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LoginModal: React.FC = () => {
  const {
    isLoginModalOpen,
    setIsLoginModalOpen,
    teachers,
    currentTeacher,
    switchTeacher
  } = useApp();

  const [username, setUsername] = useState('teacher_por');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  if (!isLoginModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoginModalOpen(false);
  };

  return (
    <div
      id="login-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
    >
      <div
        id="login-modal-card"
        className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative my-auto animate-in fade-in zoom-in-95 duration-150"
      >
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-xl"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="pt-8 pb-4 px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 mx-auto flex items-center justify-center text-white shadow-lg shadow-blue-500/25 mb-3">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Student Behavior
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1">
            ระบบคะแนนความประพฤตินักเรียน
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="px-6 py-3 space-y-3.5">
          <div className="text-center font-bold text-slate-700 text-sm pb-1">
            เข้าสู่ระบบ
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ชื่อผู้ใช้
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="กรอกชื่อผู้ใช้"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-8 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              รหัสผ่าน
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="กรอกรหัสผ่าน"
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-8 pr-9 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] pt-1">
            <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span>จดจำฉัน</span>
            </label>
            <span className="text-blue-600 hover:underline cursor-pointer">
              ลืมรหัสผ่าน?
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/25 transition-all cursor-pointer mt-2"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        {/* Quick Teacher Preset Switcher */}
        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100">
          <p className="text-[11px] font-semibold text-slate-500 text-center mb-2.5">
            หรือเลือกเข้าใช้งานด้วยบัญชีตัวอย่าง:
          </p>

          <div className="space-y-1.5">
            {teachers.map((t) => (
              <div
                key={t.id}
                onClick={() => {
                  switchTeacher(t.id);
                  setIsLoginModalOpen(false);
                }}
                className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  t.id === currentTeacher.id
                    ? 'bg-blue-50/80 border-blue-400'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <img src={t.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-800">{t.name}</p>
                    <p className="text-[10px] text-slate-500">{t.role}</p>
                  </div>
                </div>
                {t.id === currentTeacher.id && (
                  <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-md font-semibold">
                    เลือกอยู่
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="text-[10px] text-slate-400 text-center mt-3">
            เวอร์ชัน 1.0.0
          </p>
        </div>
      </div>
    </div>
  );
};
