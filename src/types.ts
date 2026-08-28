export type BehaviorLevel = 'ดีมาก' | 'ดี' | 'พอใช้' | 'ควรปรับปรุง' | 'ต้องติดตาม';

export interface Student {
  id: string;
  name: string;
  studentCode: string;
  grade: string; // e.g. 'ป.6', 'ป.5', 'ป.4', 'ป.3', 'ป.2', 'ป.1'
  room: string;  // e.g. '1', '2'
  number: number; // เลขที่
  score: number;
  avatarUrl: string;
  gender: 'male' | 'female';
  parentName?: string;
  parentPhone?: string;
  advisorTeacher?: string;
}

export interface BehaviorItem {
  id: string;
  title: string;
  points: number; // e.g. +2, +3, -2, -10
  type: 'positive' | 'negative';
  category: 'attendance' | 'academic' | 'moral' | 'discipline' | 'general';
  icon: string;
  description?: string;
}

export interface BehaviorLog {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  room: string;
  studentNumber: number;
  behaviorId: string;
  behaviorTitle: string;
  points: number; // e.g. +3 or -2
  type: 'positive' | 'negative';
  note?: string;
  date: string; // e.g. "28 ส.ค. 2567"
  time: string; // e.g. "08:30"
  timestamp: number;
  recordedBy: string; // e.g. "ครูปอ"
}

export interface TeacherAlert {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  room: string;
  studentNumber: number;
  score: number;
  type: 'low_score' | 'severe_incident';
  message: string;
  date: string;
  timestamp: number;
  isRead: boolean;
  status: 'pending' | 'contacted' | 'resolved';
  followUpNote?: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  grade: string;
  room: string;
  avatar: string;
  email: string;
}

export interface ScoreSettings {
  initialScore: number;
  maxScore: number;
  minScore: number;
  alertThreshold: number; // default 50
  excellentThreshold: number; // >= 80
  goodThreshold: number; // 70-79
  fairThreshold: number; // 50-69
  needsImprovementThreshold: number; // 30-49
}

export type ActiveTab = 'dashboard' | 'students' | 'record' | 'reports' | 'alerts' | 'settings';
