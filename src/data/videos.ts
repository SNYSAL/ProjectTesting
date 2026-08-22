export interface Video {
  slug: string;
  title: string;
  duration: string;
  date: string;
  views: string;
  youtubeId: string;
  description?: string;
  featured?: boolean;
}

export const videos: Video[] = [
  {
    slug: 'city-nights-documentary',
    title: 'สารคดีสั้น: "ชีวิตยามค่ำคืนในกรุงเทพฯ"',
    duration: '24:15',
    date: '22 สิงหาคม 2569',
    views: '125,430',
    youtubeId: 'dQw4w9WgXcQ',
    description: 'สำรวจอีกด้านของกรุงเทพฯ ยามค่ำคืน ตั้งแต่ตลาดนัดกลางคืนจนถึงชีวิตในซอยลึก',
    featured: true,
  },
  {
    slug: 'muay-thai-highlights',
    title: 'รวมไฮไลท์: ศึกมวยไทยชิงแชมป์ราชดำเนิน',
    duration: '18:32',
    date: '21 สิงหาคม 2569',
    views: '89,215',
    youtubeId: 'oHg5SJYRHA0',
    description: 'รวมจังหวะเด็ดจากคู่มวยสำคัญในศึกชิงแชมป์ราชดำเนินสัปดาห์ที่ผ่านมา',
  },
  {
    slug: 'thai-street-food',
    title: 'กินอยู่กับดาวสยาม: 10 ร้าน street food ที่ต้องลอง',
    duration: '32:45',
    date: '20 สิงหาคม 2569',
    views: '234,890',
    youtubeId: 'kJQP7kiw5Fk',
    description: 'พาไปชิมอาหารริมทางทั่วกรุงเทพฯ ร้านเด็ดที่คุณไม่ควรพลาด',
  },
  {
    slug: 'rainy-day-tips',
    title: 'สาระสุขภาพ: เตรียมตัวรับมือฤดูฝนอย่างปลอดภัย',
    duration: '12:20',
    date: '19 สิงา���คม 2569',
    views: '45,670',
    youtubeId: 'LXb3EKWsInQ',
    description: 'คำแนะนำจากแพทย์ผู้เชี่ยวชาญเพื่อสุขภาพที่ดีในช่วงฤดูฝน',
  },
  {
    slug: 'music-live-session',
    title: 'Live Session: วง Scrubb แสดงสดในสตูดิโอ',
    duration: '45:10',
    date: '18 สิงหาคม 2569',
    views: '156,780',
    youtubeId: 'fJ9rUzIMcZQ',
    description: 'วง Scrubb มาแสดงสดในสตูดิโอของเรา พร้อมพูดคุยเรื่องอัลบั้มใหม่',
  },
  {
    slug: 'thai-artisan-craft',
    title: 'สารคดี: ช่างฝีมือไทยในศตวรรษที่ 21',
    duration: '28:55',
    date: '17 สิงหาคม 2569',
    views: '67,340',
    youtubeId: 'rFeorp62tUg',
    description: 'ตามรอยช่างฝีมือไทยที่ยังคงรักษาภูมิปัญญาท้องถิ่นไว้',
  },
  {
    slug: 'election-debate-2026',
    title: '-live: การดีเบตผู้สมัครผู้ว่าฯ กทม.',
    duration: '1:32:15',
    date: '16 สิงหาคม 2569',
    views: '312,560',
    youtubeId: 'jNQXAC9IVRw',
    description: 'บันทึกเทปการดีเบตของผู้สมัครรับเลือกตั้งผู้ว่าราชการกรุงเทพมหานคร',
  },
  {
    slug: 'tropical-rainforest',
    title: 'สารคดี: ป่าฝนเขตร้อน — อัญมณีที่ถูกลืม',
    duration: '35:42',
    date: '15 สิงหาคม 2569',
    views: '78,920',
    youtubeId: 'nLtmEjqzg7M',
    description: 'สำรวจความงามของป่าฝนเขตร้อนในภาคใต้ของไทย',
  },
  {
    slug: 'tech-ai-thailand',
    title: 'Tech Talk: AI กับอนาคตของสื่อโทรทัศน์ไทย',
    duration: '22:18',
    date: '14 สิงหาคม 2569',
    views: '54,230',
    youtubeId: 'aircAruvnKk',
    description: 'พูดคุยกับผู้เชี่ยวชาญเรื่อง AI และผลกระทบต่ออุตสาหกรรมสื่อ',
  },
  {
    slug: 'floating-market-life',
    title: 'ตามรอย: ชีวิตคนตลาดน้ำดำเนินสะดวก',
    duration: '19:55',
    date: '13 สิงหาคม 2569',
    views: '92,450',
    youtubeId: 'kO4Yx0Kx0x4',
    description: 'พาชมวิถีชีวิตชาวตลาดน้ำดำเนินสะดวกที่ยังคงดำเนินมาจนถึงทุกวันนี้',
  },
];
