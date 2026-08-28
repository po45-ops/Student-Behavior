import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Student,
  BehaviorItem,
  BehaviorLog,
  TeacherAlert,
  TeacherProfile,
  ScoreSettings,
  ActiveTab
} from '../types';
import {
  INITIAL_STUDENTS,
  INITIAL_BEHAVIOR_ITEMS,
  INITIAL_BEHAVIOR_LOGS,
  INITIAL_ALERTS,
  INITIAL_TEACHERS,
  INITIAL_SCORE_SETTINGS
} from '../data/initialData';
import { getThaiDateString, getThaiTimeString } from '../utils/thaiDate';
import confetti from 'canvas-confetti';

interface AppContextType {
  students: Student[];
  behaviorItems: BehaviorItem[];
  behaviorLogs: BehaviorLog[];
  alerts: TeacherAlert[];
  teachers: TeacherProfile[];
  currentTeacher: TeacherProfile;
  settings: ScoreSettings;
  activeTab: ActiveTab;
  selectedTerm: string;
  selectedStudentForRecord: Student | null;
  selectedStudentForProfile: Student | null;
  isRecordModalOpen: boolean;
  isProfileModalOpen: boolean;
  isLoginModalOpen: boolean;
  unreadAlertsCount: number;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedTerm: (term: string) => void;
  openRecordModal: (student?: Student | null) => void;
  closeRecordModal: () => void;
  openProfileModal: (student: Student) => void;
  closeProfileModal: () => void;
  setIsLoginModalOpen: (open: boolean) => void;
  switchTeacher: (teacherId: string) => void;
  recordBehavior: (
    studentId: string,
    behaviorId: string,
    customNote?: string,
    customPoints?: number
  ) => { success: boolean; newScore: number; alertTriggered: boolean };
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addBehaviorItem: (item: Omit<BehaviorItem, 'id'>) => void;
  updateBehaviorItem: (id: string, data: Partial<BehaviorItem>) => void;
  deleteBehaviorItem: (id: string) => void;
  updateSettings: (newSettings: Partial<ScoreSettings>) => void;
  markAlertRead: (alertId: string) => void;
  markAllAlertsRead: () => void;
  updateAlertStatus: (alertId: string, status: TeacherAlert['status'], note?: string) => void;
  resetToDefaults: () => void;
}

const STORAGE_KEYS = {
  STUDENTS: 'sb_students_v1',
  BEHAVIORS: 'sb_behaviors_v1',
  LOGS: 'sb_logs_v1',
  ALERTS: 'sb_alerts_v1',
  TEACHERS: 'sb_teachers_v1',
  CURRENT_TEACHER: 'sb_current_teacher_v1',
  SETTINGS: 'sb_settings_v1',
  TERM: 'sb_term_v1'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage or defaults
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [behaviorItems, setBehaviorItems] = useState<BehaviorItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BEHAVIORS);
    return saved ? JSON.parse(saved) : INITIAL_BEHAVIOR_ITEMS;
  });

  const [behaviorLogs, setBehaviorLogs] = useState<BehaviorLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
    return saved ? JSON.parse(saved) : INITIAL_BEHAVIOR_LOGS;
  });

  const [alerts, setAlerts] = useState<TeacherAlert[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ALERTS);
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [teachers, setTeachers] = useState<TeacherProfile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEACHERS);
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [currentTeacher, setCurrentTeacher] = useState<TeacherProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_TEACHER);
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS[0];
  });

  const [settings, setSettings] = useState<ScoreSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : INITIAL_SCORE_SETTINGS;
  });

  const [selectedTerm, setSelectedTerm] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.TERM) || 'ภาคเรียนที่ 1/2567';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedStudentForRecord, setSelectedStudentForRecord] = useState<Student | null>(null);
  const [selectedStudentForProfile, setSelectedStudentForProfile] = useState<Student | null>(null);
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BEHAVIORS, JSON.stringify(behaviorItems));
  }, [behaviorItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(behaviorLogs));
  }, [behaviorLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_TEACHER, JSON.stringify(currentTeacher));
  }, [currentTeacher]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TERM, selectedTerm);
  }, [selectedTerm]);

  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;

  const openRecordModal = (student?: Student | null) => {
    setSelectedStudentForRecord(student || (students.length > 0 ? students[0] : null));
    setIsRecordModalOpen(true);
  };

  const closeRecordModal = () => {
    setIsRecordModalOpen(false);
    setSelectedStudentForRecord(null);
  };

  const openProfileModal = (student: Student) => {
    setSelectedStudentForProfile(student);
    setIsProfileModalOpen(true);
  };

  const closeProfileModal = () => {
    setIsProfileModalOpen(false);
    setSelectedStudentForProfile(null);
  };

  const switchTeacher = (teacherId: string) => {
    const found = teachers.find(t => t.id === teacherId);
    if (found) {
      setCurrentTeacher(found);
    }
  };

  const recordBehavior = (
    studentId: string,
    behaviorId: string,
    customNote?: string,
    customPoints?: number
  ) => {
    const targetStudent = students.find(s => s.id === studentId);
    const behavior = behaviorItems.find(b => b.id === behaviorId);

    if (!targetStudent || !behavior) {
      return { success: false, newScore: 0, alertTriggered: false };
    }

    const deltaPoints = customPoints !== undefined ? customPoints : behavior.points;
    const oldScore = targetStudent.score;
    const newScore = Math.max(0, Math.min(settings.maxScore, oldScore + deltaPoints));

    // Update student score
    setStudents(prev =>
      prev.map(s => (s.id === studentId ? { ...s, score: newScore } : s))
    );

    // Keep profile modal student updated if open
    if (selectedStudentForProfile && selectedStudentForProfile.id === studentId) {
      setSelectedStudentForProfile({ ...selectedStudentForProfile, score: newScore });
    }

    // Trigger celebration confetti for positive points
    if (deltaPoints > 0) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore if confetti fails
      }
    }

    const now = new Date();
    const newLog: BehaviorLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      studentId: targetStudent.id,
      studentName: targetStudent.name,
      grade: targetStudent.grade,
      room: targetStudent.room,
      studentNumber: targetStudent.number,
      behaviorId: behavior.id,
      behaviorTitle: behavior.title,
      points: deltaPoints,
      type: deltaPoints >= 0 ? 'positive' : 'negative',
      note: customNote || (deltaPoints >= 0 ? behavior.title : behavior.title),
      date: getThaiDateString(now),
      time: getThaiTimeString(now),
      timestamp: now.getTime(),
      recordedBy: currentTeacher.name
    };

    setBehaviorLogs(prev => [newLog, ...prev]);

    // Check if alert threshold reached (e.g. score drops to < 50)
    let alertTriggered = false;
    if (newScore < settings.alertThreshold && (oldScore >= settings.alertThreshold || deltaPoints <= -5)) {
      alertTriggered = true;
      const newAlert: TeacherAlert = {
        id: `alt-${Date.now()}`,
        studentId: targetStudent.id,
        studentName: targetStudent.name,
        grade: targetStudent.grade,
        room: targetStudent.room,
        studentNumber: targetStudent.number,
        score: newScore,
        type: 'low_score',
        message: `${targetStudent.name} (${targetStudent.grade}/${targetStudent.room} เลขที่ ${targetStudent.number}) มีคะแนนความประพฤติ ${newScore} คะแนน (ต่ำกว่าเกณฑ์ ${settings.alertThreshold} คะแนน) ควรติดตามและพูดคุยกับนักเรียน`,
        date: `${getThaiDateString(now)} ${getThaiTimeString(now)}`,
        timestamp: now.getTime(),
        isRead: false,
        status: 'pending'
      };
      setAlerts(prev => [newAlert, ...prev]);
    }

    return { success: true, newScore, alertTriggered };
  };

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const newId = `s-${Date.now()}`;
    const newStudent: Student = {
      ...studentData,
      id: newId
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents(prev => prev.map(s => (s.id === id ? { ...s, ...data } : s)));
    if (selectedStudentForProfile && selectedStudentForProfile.id === id) {
      setSelectedStudentForProfile(prev => (prev ? { ...prev, ...data } : null));
    }
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    if (selectedStudentForProfile && selectedStudentForProfile.id === id) {
      closeProfileModal();
    }
  };

  const addBehaviorItem = (itemData: Omit<BehaviorItem, 'id'>) => {
    const newId = `bh-${Date.now()}`;
    setBehaviorItems(prev => [...prev, { ...itemData, id: newId }]);
  };

  const updateBehaviorItem = (id: string, data: Partial<BehaviorItem>) => {
    setBehaviorItems(prev => prev.map(b => (b.id === id ? { ...b, ...data } : b)));
  };

  const deleteBehaviorItem = (id: string) => {
    setBehaviorItems(prev => prev.filter(b => b.id !== id));
  };

  const updateSettings = (newSettings: Partial<ScoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const markAlertRead = (alertId: string) => {
    setAlerts(prev => prev.map(a => (a.id === alertId ? { ...a, isRead: true } : a)));
  };

  const markAllAlertsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
  };

  const updateAlertStatus = (alertId: string, status: TeacherAlert['status'], note?: string) => {
    setAlerts(prev =>
      prev.map(a =>
        a.id === alertId
          ? { ...a, status, followUpNote: note !== undefined ? note : a.followUpNote, isRead: true }
          : a
      )
    );
  };

  const resetToDefaults = () => {
    setStudents(INITIAL_STUDENTS);
    setBehaviorItems(INITIAL_BEHAVIOR_ITEMS);
    setBehaviorLogs(INITIAL_BEHAVIOR_LOGS);
    setAlerts(INITIAL_ALERTS);
    setTeachers(INITIAL_TEACHERS);
    setCurrentTeacher(INITIAL_TEACHERS[0]);
    setSettings(INITIAL_SCORE_SETTINGS);
    localStorage.clear();
  };

  return (
    <AppContext.Provider
      value={{
        students,
        behaviorItems,
        behaviorLogs,
        alerts,
        teachers,
        currentTeacher,
        settings,
        activeTab,
        selectedTerm,
        selectedStudentForRecord,
        selectedStudentForProfile,
        isRecordModalOpen,
        isProfileModalOpen,
        isLoginModalOpen,
        unreadAlertsCount,
        setActiveTab,
        setSelectedTerm,
        openRecordModal,
        closeRecordModal,
        openProfileModal,
        closeProfileModal,
        setIsLoginModalOpen,
        switchTeacher,
        recordBehavior,
        addStudent,
        updateStudent,
        deleteStudent,
        addBehaviorItem,
        updateBehaviorItem,
        deleteBehaviorItem,
        updateSettings,
        markAlertRead,
        markAllAlertsRead,
        updateAlertStatus,
        resetToDefaults
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
