export type ProgramCategory = 'ข่าว' | 'บันเทิง' | 'กีฬา' | 'สารคดี';

export interface Program {
  name: string;
  category: ProgramCategory;
  startHour: number;
  startMinute: number;
  durationMinutes: number;
  description?: string;
}

export interface DaySchedule {
  day: string;
  dayThai: string;
  programs: Program[];
}

export const categoryColors: Record<ProgramCategory, { bg: string; text: string; border: string }> = {
  'ข่าว': { bg: 'bg-brand-red/30', text: 'text-brand-red', border: 'border-brand-red/50' },
  'บันเทิง': { bg: 'bg-purple-500/30', text: 'text-purple-400', border: 'border-purple-500/50' },
  'กีฬา': { bg: 'bg-green-500/30', text: 'text-green-400', border: 'border-green-500/50' },
  'สารคดี': { bg: 'bg-blue-500/30', text: 'text-blue-400', border: 'border-blue-500/50' },
};

export const categoryTags: Record<ProgramCategory, string> = {
  'ข่าว': 'tag-news',
  'บันเทิง': 'tag-entertainment',
  'กีฬา': 'tag-sports',
  'สารคดี': 'tag-documentary',
};

const morningPrograms: Program[] = [
  { name: 'ข่าวเช้าวันใหม่', category: 'ข่าว', startHour: 5, startMinute: 0, durationMinutes: 60, description: 'สรุปข่าวเด่นประจำวัน' },
  { name: 'ภาษาไทย每日', category: 'สารคดี', startHour: 6, startMinute: 0, durationMinutes: 30, description: 'เรียนรู้ภาษาไทยจากสารคดี' },
  { name: 'สุขภาพดีทุกวัน', category: 'สารคดี', startHour: 6, startMinute: 30, durationMinutes: 30, description: 'สาระสุขภาพสำหรับทุกคน' },
  { name: 'ข่าวการเงิน', category: 'ข่าว', startHour: 7, startMinute: 0, durationMinutes: 30, description: 'ข่าวเศรษฐกิจและการเงิน' },
  { name: 'อาหารเช้ากับดาวสยาม', category: 'บันเทิง', startHour: 7, startMinute: 30, durationMinutes: 60, description: 'รายการทำอาหารยามเช้า' },
  { name: 'ข่าวเด่นประจำวัน', category: 'ข่าว', startHour: 8, startMinute: 30, durationMinutes: 30, description: 'สรุปข่าวสำคัญ' },
  { name: 'ตลาดหุ้นเช้า', category: 'ข่าว', startHour: 9, startMinute: 0, durationMinutes: 60, description: 'การซื้อขายในตลาดหลักทรัพย์' },
];

const afternoonPrograms: Program[] = [
  { name: 'สาระความรู้', category: 'สารคดี', startHour: 12, startMinute: 0, durationMinutes: 60, description: 'สารคดีสั้นให้ความรู้' },
  { name: 'ข่าวบ่าย', category: 'ข่าว', startHour: 13, startMinute: 0, durationMinutes: 30, description: 'สรุปข่าวประจำวัน' },
  { name: 'กีฬามันส์', category: 'กีฬา', startHour: 13, startMinute: 30, durationMinutes: 60, description: 'รวมเหตุการณ์กีฬาเด่น' },
  { name: 'ละครหลังข่าว', category: 'บันเทิง', startHour: 14, startMinute: 30, durationMinutes: 90, description: 'ละครดราม่ายามบ่าย' },
  { name: 'ข่าวต้นชั่วโมง', category: 'ข่าว', startHour: 16, startMinute: 0, durationMinutes: 30, description: 'ข่าวรอบดึก' },
];

const eveningPrograms: Program[] = [
  { name: 'ข่าวค่ำวันนี้', category: 'ข่าว', startHour: 18, startMinute: 0, durationMinutes: 60, description: 'ข่าวสำคัญประจำวัน' },
  { name: ' metavoice Tonight', category: 'บันเทิง', startHour: 19, startMinute: 0, durationMinutes: 60, description: 'วาไรตี้บันเทิงยามค่ำ' },
  { name: 'พระ商户 Nights', category: 'บันเทิง', startHour: 20, startMinute: 0, durationMinutes: 120, description: 'ละครดราม่าเรื่องเด่น' },
  { name: 'ข่าวดึก', category: 'ข่าว', startHour: 22, startMinute: 0, durationMinutes: 30, description: 'สรุปข่าวประจำวัน' },
  { name: 'สารคดีโลก', category: 'สารคดี', startHour: 22, startMinute: 30, durationMinutes: 60, description: 'สารคดีสำรวจโลก' },
  { name: 'Night Sport', category: 'กีฬา', startHour: 23, startMinute: 30, durationMinutes: 90, description: 'รวมไฮไลท์กีฬารอบโลก' },
];

export const weeklySchedule: DaySchedule[] = [
  { day: 'mon', dayThai: 'จันทร์', programs: [...morningPrograms, ...afternoonPrograms, ...eveningPrograms] },
  { day: 'tue', dayThai: 'อังคาร', programs: [...morningPrograms, ...afternoonPrograms, ...eveningPrograms] },
  { day: 'wed', dayThai: 'พุธ', programs: [...morningPrograms, ...afternoonPrograms, ...eveningPrograms] },
  { day: 'thu', dayThai: 'พฤหัสบดี', programs: [...morningPrograms, ...afternoonPrograms, ...eveningPrograms] },
  { day: 'fri', dayThai: 'ศุกร์', programs: [...morningPrograms, ...afternoonPrograms, ...eveningPrograms] },
  {
    day: 'sat',
    dayThai: 'เสาร์',
    programs: [
      { name: 'ข่าวเช้าวันเสาร์', category: 'ข่าว', startHour: 6, startMinute: 0, durationMinutes: 60 },
      { name: 'กีฬาสุดสัปดาห์', category: 'กีฬา', startHour: 7, startMinute: 0, durationMinutes: 120, description: 'รวมไฮไลท์กีฬาสุดสัปดาห์' },
      { name: 'บันเทิง Weekend', category: 'บันเทิง', startHour: 9, startMinute: 0, durationMinutes: 120, description: 'วาไรตี้สุดสัปดาห์' },
      { name: 'สารคดี nature', category: 'สารคดี', startHour: 12, startMinute: 0, durationMinutes: 180, description: 'สารคดีธรรมชาติรอบโลก' },
      { name: 'ข่าวค่ำเสาร์', category: 'ข่าว', startHour: 18, startMinute: 0, durationMinutes: 60 },
      { name: 'ภาพยนตร์สุดสัปดาห์', category: 'บันเทิง', startHour: 20, startMinute: 0, durationMinutes: 180, description: 'ภาพยนตร์เรื่องดัง' },
    ],
  },
  {
    day: 'sun',
    dayThai: 'อาทิตย์',
    programs: [
      { name: 'ข่าวเช้าวันอาทิตย์', category: 'ข่าว', startHour: 6, startMinute: 0, durationMinutes: 60 },
      { name: 'กีฬา Sunday', category: 'กีฬา', startHour: 7, startMinute: 0, durationMinutes: 180, description: 'ถ่ายทอดสดกีฬา' },
      { name: 'สารคดีสร้างแรงบันดาลใจ', category: 'สารคดี', startHour: 12, startMinute: 0, durationMinutes: 120 },
      { name: 'ข่าวค่ำวันอาทิตย์', category: 'ข่าว', startHour: 18, startMinute: 0, durationMinutes: 60 },
      { name: 'Variety Sunday', category: 'บันเทิง', startHour: 19, startMinute: 0, durationMinutes: 120 },
      { name: 'Talk Show ค่ำคืน', category: 'บันเทิง', startHour: 21, startMinute: 0, durationMinutes: 120 },
    ],
  },
];

export const timeSlots = Array.from({ length: 20 }, (_, i) => i + 5); // 5:00 - 24:00
