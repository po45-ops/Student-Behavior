import { Student, BehaviorItem, BehaviorLog, TeacherAlert, TeacherProfile, ScoreSettings } from '../types';

export const INITIAL_TEACHERS: TeacherProfile[] = [
  {
    id: 't1',
    name: 'ครูปอ',
    role: 'ครูประจำชั้น ป.6/1',
    grade: 'ป.6',
    room: '1',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80',
    email: 'por.teacher@school.ac.th'
  },
  {
    id: 't2',
    name: 'ครูสมศรี',
    role: 'ครูประจำชั้น ป.5/1',
    grade: 'ป.5',
    room: '1',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    email: 'somsri.k@school.ac.th'
  },
  {
    id: 't3',
    name: 'ครูวิชัย',
    role: 'หัวหน้าฝ่ายกิจการนักเรียน',
    grade: 'ทั้งหมด',
    room: 'ทุกห้อง',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    email: 'wichai.admin@school.ac.th'
  }
];

export const INITIAL_BEHAVIOR_ITEMS: BehaviorItem[] = [
  // พฤติกรรมเชิงบวก (Positive)
  {
    id: 'pos-1',
    title: 'เข้าเรียนตรงเวลา',
    points: 2,
    type: 'positive',
    category: 'attendance',
    icon: 'clock',
    description: 'มาเข้าแถวและเข้าห้องเรียนตรงเวลา'
  },
  {
    id: 'pos-2',
    title: 'ช่วยเหลือเพื่อน',
    points: 3,
    type: 'positive',
    category: 'moral',
    icon: 'users',
    description: 'อธิบายการบ้าน มีน้ำใจ ช่วยเหลือกิจกรรมส่วนรวม'
  },
  {
    id: 'pos-3',
    title: 'ทำความสะอาดห้องเรียน',
    points: 2,
    type: 'positive',
    category: 'discipline',
    icon: 'broom',
    description: 'ปฏิบัติหน้าที่เวรประจำวันอย่างเรียบร้อย'
  },
  {
    id: 'pos-4',
    title: 'แต่งกายถูกระเบียบ',
    points: 2,
    type: 'positive',
    category: 'discipline',
    icon: 'shirt',
    description: 'เสื้อผ้า ทรงผม และเครื่องแบบถูกต้องตามระเบียบ'
  },
  {
    id: 'pos-5',
    title: 'ส่งงานตรงเวลา',
    points: 2,
    type: 'positive',
    category: 'academic',
    icon: 'file-check',
    description: 'ส่งการบ้านและใบงานครบถ้วนตรงตามกำหนด'
  },
  {
    id: 'pos-6',
    title: 'มีน้ำใจ / มารยาทดี',
    points: 3,
    type: 'positive',
    category: 'moral',
    icon: 'heart',
    description: 'ไหว้คุณครู พูดจาสุภาพ มีสัมมาคารวะ'
  },
  {
    id: 'pos-7',
    title: 'บำเพ็ญประโยชน์ / จิตอาสา',
    points: 5,
    type: 'positive',
    category: 'moral',
    icon: 'sparkles',
    description: 'เข้าร่วมกิจกรรมจิตอาสาพัฒนาโรงเรียน'
  },
  {
    id: 'pos-8',
    title: 'สร้างชื่อเสียงให้โรงเรียน',
    points: 10,
    type: 'positive',
    category: 'academic',
    icon: 'award',
    description: 'ได้รับรางวัลจากการแข่งขันระดับเขต/จังหวัด/ประเทศ'
  },

  // พฤติกรรมเชิงลบ (Negative)
  {
    id: 'neg-1',
    title: 'มาสาย',
    points: -2,
    type: 'negative',
    category: 'attendance',
    icon: 'alert-circle',
    description: 'มาโรงเรียนหลังเวลาเข้าแถวเคารพธงชาติ'
  },
  {
    id: 'neg-2',
    title: 'พูดคำหยาบ',
    points: -3,
    type: 'negative',
    category: 'discipline',
    icon: 'message-square-off',
    description: 'ใช้ถ้อยคำไม่สุภาพ ล้อเลียน หรือด่าทอผู้อื่น'
  },
  {
    id: 'neg-3',
    title: 'ไม่ส่งงานที่ได้รับมอบหมาย',
    points: -5,
    type: 'negative',
    category: 'academic',
    icon: 'file-x',
    description: 'ไม่ส่งชิ้นงานหรือการบ้านตามที่ครูผู้สอนกำหนด'
  },
  {
    id: 'neg-4',
    title: 'ทะเลาะวิวาท',
    points: -10,
    type: 'negative',
    category: 'discipline',
    icon: 'swords',
    description: 'ใช้ความรุนแรง ชกต่อย หรือทำร้ายร่างกายเพื่อน'
  },
  {
    id: 'neg-5',
    title: 'หนีเรียน / ออกนอกโรงเรียน',
    points: -10,
    type: 'negative',
    category: 'attendance',
    icon: 'door-open',
    description: 'ไม่เข้าเรียนในคาบเรียน หรือแอบออกนอกรั้วโรงเรียน'
  },
  {
    id: 'neg-6',
    title: 'เล่นโทรศัพท์ในเวลาเรียน',
    points: -3,
    type: 'negative',
    category: 'discipline',
    icon: 'smartphone',
    description: 'นำสมาร์ทโฟนหรืออุปกรณ์เกมมาเล่นขณะครูสอน'
  },
  {
    id: 'neg-7',
    title: 'แต่งกายผิดระเบียบ',
    points: -2,
    type: 'negative',
    category: 'discipline',
    icon: 'shirt',
    description: 'ไม่สวมถุงเท้า/รองเท้าตามแบบ ชายเสื้อหลุดลุ่ย'
  },
  {
    id: 'neg-8',
    title: 'ทิ้งขยะไม่เป็นที่',
    points: -2,
    type: 'negative',
    category: 'discipline',
    icon: 'trash-2',
    description: 'ทิ้งเศษอาหารหรือบรรจุภัณฑ์บนโต๊ะหรือพื้นสนาม'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's-601-01',
    name: 'ด.ช.ธนวัฒน์ ใจดี',
    studentCode: '60101',
    grade: 'ป.6',
    room: '1',
    number: 1,
    score: 98,
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายสมบัติ ใจดี',
    parentPhone: '081-234-5678',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-602-02',
    name: 'ด.ญ.กมลวรรณ รักเรียน',
    studentCode: '60202',
    grade: 'ป.6',
    room: '2',
    number: 2,
    score: 96,
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางปราณี รักเรียน',
    parentPhone: '082-345-6789',
    advisorTeacher: 'ครูพิมพา'
  },
  {
    id: 's-501-03',
    name: 'ด.ช.พัชรพล ตั้งใจเรียน',
    studentCode: '50103',
    grade: 'ป.5',
    room: '1',
    number: 3,
    score: 95,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายวิรัช ตั้งใจเรียน',
    parentPhone: '083-456-7890',
    advisorTeacher: 'ครูสมศรี'
  },
  {
    id: 's-601-04',
    name: 'ด.ญ.นภัสวรรณ ร่าเริง',
    studentCode: '60104',
    grade: 'ป.6',
    room: '1',
    number: 4,
    score: 88,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางสิริพร ร่าเริง',
    parentPhone: '084-567-8901',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-601-05',
    name: 'ด.ช.ปัณณวิชญ์ ซื่อสัตย์',
    studentCode: '60105',
    grade: 'ป.6',
    room: '1',
    number: 5,
    score: 85,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายมานะ ซื่อสัตย์',
    parentPhone: '085-678-9012',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-601-06',
    name: 'ด.ญ.สุภัสสรา มีน้ำใจ',
    studentCode: '60106',
    grade: 'ป.6',
    room: '1',
    number: 6,
    score: 78,
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางจิตรา มีน้ำใจ',
    parentPhone: '086-789-0123',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-501-07',
    name: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    studentCode: '50107',
    grade: 'ป.5',
    room: '1',
    number: 7,
    score: 45,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายชาตรี ไม่ตั้งใจเรียน',
    parentPhone: '087-890-1234',
    advisorTeacher: 'ครูสมศรี'
  },
  {
    id: 's-402-12',
    name: 'ด.ญ.วรรณนิสา ขยันน้อย',
    studentCode: '40212',
    grade: 'ป.4',
    room: '2',
    number: 12,
    score: 48,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางเพ็ญศรี ขยันน้อย',
    parentPhone: '088-901-2345',
    advisorTeacher: 'ครูธนา'
  },
  {
    id: 's-601-15',
    name: 'ด.ช.กฤษฎา มาสายบ่อย',
    studentCode: '60115',
    grade: 'ป.6',
    room: '1',
    number: 15,
    score: 50,
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายกิตติ มาสายบ่อย',
    parentPhone: '089-012-3456',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-601-08',
    name: 'ด.ช.ชนาธิป ยิ้มแย้ม',
    studentCode: '60108',
    grade: 'ป.6',
    room: '1',
    number: 8,
    score: 92,
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายประสิทธิ์ ยิ้มแย้ม',
    parentPhone: '081-998-8776',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-601-09',
    name: 'ด.ญ.ชลธิชา แก้วใส',
    studentCode: '60109',
    grade: 'ป.6',
    room: '1',
    number: 9,
    score: 89,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางรัตนา แก้วใส',
    parentPhone: '082-887-7665',
    advisorTeacher: 'ครูปอ'
  },
  {
    id: 's-602-05',
    name: 'ด.ช.ธีรพัฒน์ แสงทอง',
    studentCode: '60205',
    grade: 'ป.6',
    room: '2',
    number: 5,
    score: 91,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายสุนทร แสงทอง',
    parentPhone: '083-776-6554',
    advisorTeacher: 'ครูพิมพา'
  },
  {
    id: 's-502-08',
    name: 'ด.ญ.กัญญารัตน์ สว่างศรี',
    studentCode: '50208',
    grade: 'ป.5',
    room: '2',
    number: 8,
    score: 86,
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    gender: 'female',
    parentName: 'นางศิริพร สว่างศรี',
    parentPhone: '084-665-5443',
    advisorTeacher: 'ครูสมชาย'
  },
  {
    id: 's-401-03',
    name: 'ด.ช.อัครเดช รักษ์ดี',
    studentCode: '40103',
    grade: 'ป.4',
    room: '1',
    number: 3,
    score: 94,
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    parentName: 'นายเดชา รักษ์ดี',
    parentPhone: '085-554-4332',
    advisorTeacher: 'ครูนารี'
  }
];

export const INITIAL_BEHAVIOR_LOGS: BehaviorLog[] = [
  {
    id: 'log-1',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'pos-2',
    behaviorTitle: 'ช่วยเหลือเพื่อน',
    points: 3,
    type: 'positive',
    note: 'ช่วยเหลือเพื่อนที่ไม่เข้าใจการบ้าน',
    date: '28 ส.ค. 2567',
    time: '14:20',
    timestamp: Date.now() - 3600000 * 2,
    recordedBy: 'ครูสมศรี'
  },
  {
    id: 'log-2',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'pos-3',
    behaviorTitle: 'ทำความสะอาดห้องเรียน',
    points: 2,
    type: 'positive',
    note: 'ทำเวรห้องเรียนเรียบร้อย',
    date: '27 ส.ค. 2567',
    time: '16:00',
    timestamp: Date.now() - 86400000 * 1,
    recordedBy: 'ครูสมศรี'
  },
  {
    id: 'log-3',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'neg-1',
    behaviorTitle: 'มาสาย',
    points: -2,
    type: 'negative',
    note: 'มาสายหลังเคารพธงชาติ 15 นาที',
    date: '25 ส.ค. 2567',
    time: '08:15',
    timestamp: Date.now() - 86400000 * 3,
    recordedBy: 'ครูปอ'
  },
  {
    id: 'log-4',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'pos-4',
    behaviorTitle: 'แต่งกายถูกระเบียบ',
    points: 2,
    type: 'positive',
    note: 'แต่งกายเรียบร้อยในวันตรวจสุขอนามัย',
    date: '22 ส.ค. 2567',
    time: '08:30',
    timestamp: Date.now() - 86400000 * 6,
    recordedBy: 'ครูสมศรี'
  },
  {
    id: 'log-5',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'neg-2',
    behaviorTitle: 'พูดคำหยาบ',
    points: -3,
    type: 'negative',
    note: 'พูดคำหยาบกับเพื่อนขณะเล่นกีฬา',
    date: '20 ส.ค. 2567',
    time: '15:30',
    timestamp: Date.now() - 86400000 * 8,
    recordedBy: 'ครูวิชัย'
  },
  {
    id: 'log-6',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    behaviorId: 'neg-3',
    behaviorTitle: 'ไม่ส่งงานที่ได้รับมอบหมาย',
    points: -5,
    type: 'negative',
    note: 'ไม่ส่งงานวิชาคณิตศาสตร์ 3 ครั้งติดต่อกัน',
    date: '18 ส.ค. 2567',
    time: '11:00',
    timestamp: Date.now() - 86400000 * 10,
    recordedBy: 'ครูสมศรี'
  },
  {
    id: 'log-7',
    studentId: 's-601-01',
    studentName: 'ด.ช.ธนวัฒน์ ใจดี',
    grade: 'ป.6',
    room: '1',
    studentNumber: 1,
    behaviorId: 'pos-8',
    behaviorTitle: 'สร้างชื่อเสียงให้โรงเรียน',
    points: 10,
    type: 'positive',
    note: 'ชนะเลิศการแข่งขันตอบปัญหาวิทยาศาสตร์',
    date: '28 ส.ค. 2567',
    time: '10:00',
    timestamp: Date.now() - 3600000 * 4,
    recordedBy: 'ครูปอ'
  },
  {
    id: 'log-8',
    studentId: 's-602-02',
    studentName: 'ด.ญ.กมลวรรณ รักเรียน',
    grade: 'ป.6',
    room: '2',
    studentNumber: 2,
    behaviorId: 'pos-7',
    behaviorTitle: 'บำเพ็ญประโยชน์ / จิตอาสา',
    points: 5,
    type: 'positive',
    note: 'ช่วยจัดนิทรรศการห้องสมุดโรงเรียน',
    date: '27 ส.ค. 2567',
    time: '15:00',
    timestamp: Date.now() - 86400000 * 1,
    recordedBy: 'ครูพิมพา'
  }
];

export const INITIAL_ALERTS: TeacherAlert[] = [
  {
    id: 'alt-1',
    studentId: 's-501-07',
    studentName: 'ด.ช.สมชาย ไม่ตั้งใจเรียน',
    grade: 'ป.5',
    room: '1',
    studentNumber: 7,
    score: 45,
    type: 'low_score',
    message: 'มีคะแนนความประพฤติ 45 คะแนน (ต่ำกว่าเกณฑ์ 50 คะแนน) ควรติดตามและพูดคุยกับนักเรียน',
    date: '28 ส.ค. 2567 11:00 น.',
    timestamp: Date.now() - 3600000 * 3,
    isRead: false,
    status: 'pending'
  },
  {
    id: 'alt-2',
    studentId: 's-402-12',
    studentName: 'ด.ญ.วรรณนิสา ขยันน้อย',
    grade: 'ป.4',
    room: '2',
    studentNumber: 12,
    score: 48,
    type: 'low_score',
    message: 'มีคะแนนความประพฤติ 48 คะแนน ต่ำกว่าเกณฑ์มาตรฐาน แนะนำประสานผู้ปกครอง',
    date: '27 ส.ค. 2567 14:30 น.',
    timestamp: Date.now() - 86400000 * 1,
    isRead: false,
    status: 'contacted',
    followUpNote: 'โทรแจ้งคุณแม่แล้ว นัดเข้ามาพูดคุยวันศุกร์นี้'
  },
  {
    id: 'alt-3',
    studentId: 's-601-15',
    studentName: 'ด.ช.กฤษฎา มาสายบ่อย',
    grade: 'ป.6',
    room: '1',
    studentNumber: 15,
    score: 50,
    type: 'low_score',
    message: 'คะแนนความประพฤติลดลงมาแตะเกณฑ์เตือน (50 คะแนน) เนื่องจากมาสายหลายครั้ง',
    date: '26 ส.ค. 2567 08:30 น.',
    timestamp: Date.now() - 86400000 * 2,
    isRead: true,
    status: 'pending'
  }
];

export const INITIAL_SCORE_SETTINGS: ScoreSettings = {
  initialScore: 100,
  maxScore: 100,
  minScore: 0,
  alertThreshold: 50,
  excellentThreshold: 80,
  goodThreshold: 70,
  fairThreshold: 50,
  needsImprovementThreshold: 40
};
