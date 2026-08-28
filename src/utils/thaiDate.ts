const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

const THAI_MONTHS_FULL = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

export function getThaiDateString(dateObj: Date = new Date()): string {
  const day = dateObj.getDate();
  const month = THAI_MONTHS_SHORT[dateObj.getMonth()];
  const year = dateObj.getFullYear() + 543;
  return `${day} ${month} ${year}`;
}

export function getThaiTimeString(dateObj: Date = new Date()): string {
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes} น.`;
}

export function getBehaviorLevel(score: number): {
  level: 'ดีมาก' | 'ดี' | 'พอใช้' | 'ควรปรับปรุง' | 'ต้องติดตาม';
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  badgeClass: string;
  dotColor: string;
} {
  if (score >= 80) {
    return {
      level: 'ดีมาก',
      color: '#10b981',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      borderColor: 'border-emerald-200',
      badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-300',
      dotColor: 'bg-emerald-500',
    };
  }
  if (score >= 70) {
    return {
      level: 'ดี',
      color: '#22c55e',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
      borderColor: 'border-green-200',
      badgeClass: 'bg-green-100 text-green-700 border-green-300',
      dotColor: 'bg-green-500',
    };
  }
  if (score >= 50) {
    return {
      level: 'พอใช้',
      color: '#f59e0b',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      borderColor: 'border-amber-200',
      badgeClass: 'bg-amber-100 text-amber-700 border-amber-300',
      dotColor: 'bg-amber-500',
    };
  }
  if (score >= 40) {
    return {
      level: 'ควรปรับปรุง',
      color: '#f97316',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      borderColor: 'border-orange-200',
      badgeClass: 'bg-orange-100 text-orange-700 border-orange-300',
      dotColor: 'bg-orange-500',
    };
  }
  return {
    level: 'ต้องติดตาม',
    color: '#ef4444',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-700',
    borderColor: 'border-rose-200',
    badgeClass: 'bg-rose-100 text-rose-700 border-rose-300',
    dotColor: 'bg-rose-500',
  };
}

export { THAI_MONTHS_SHORT, THAI_MONTHS_FULL };
