export const navItems = [
  { label: 'แนวทาง', href: '#approach' },
  { label: 'Beta', href: '#beta-cta' },
  { label: 'Waitlist', href: '#waitlist' },
  { label: 'Privacy', href: '#disclaimer' },
]

export const metrics = [
  {
    label: 'รูปแบบข้อมูล',
    value: 'Local-first',
    detail: 'ข้อมูลพอร์ตและบันทึกอยู่ในเครื่องของคุณก่อน โดยไม่ต้องเชื่อมบัญชีโบรกเกอร์',
  },
  {
    label: 'การใช้งาน',
    value: 'ยืนยันเองทุกครั้ง',
    detail: 'AI ช่วยจัดระเบียบความคิด แต่ทุกการตัดสินใจยังเป็นของผู้ใช้เสมอ',
  },
  {
    label: 'การเริ่มต้น',
    value: 'No API',
    detail: 'เริ่มจาก Google Sheets, Excel หรือข้อมูลที่คุณมีอยู่แล้วได้ทันที',
  },
]

export const principles = [
  {
    eyebrow: 'No-API AI Investment OS',
    title: 'ใช้ AI ช่วยคิดเรื่องพอร์ตโดยไม่ต้องเปิดสิทธิ์ข้อมูลให้ระบบภายนอก',
    description:
      'Aequitas เหมาะกับนักลงทุนไทยที่อยากจัดระเบียบพอร์ต ทบทวนแผน DCA และเก็บเหตุผลการตัดสินใจไว้ในพื้นที่ที่สงบและอ่านง่าย',
    items: [
      'ไม่เชื่อม broker account',
      'ไม่เป็น trading bot',
      'ไม่ใช่คำแนะนำการลงทุนส่วนบุคคล',
    ],
  },
  {
    eyebrow: 'Beginner-safe flow',
    title: 'เริ่มต้นได้แบบไม่ต้องรู้ศัพท์การเงินเยอะก่อน',
    description:
      'โหมดเริ่มต้นของเราช่วยพาไปทีละขั้น ตั้งแต่เป้าหมาย ความสบายใจกับความผันผวน ไปจนถึงการนำเข้าพอร์ตและสรุปสิ่งที่ควรดูต่อในเดือนนี้',
    items: [
      'ใช้ข้อมูลจากชีตหรือไฟล์ที่คุณมีอยู่แล้ว',
      'ทุกการนำเข้าต้องมีการตรวจสอบก่อนยืนยัน',
      'เหมาะกับการใช้งานบนมือถือและการทบทวนสั้น ๆ ระหว่างวัน',
    ],
  },
]

export const betaHighlights = [
  'เหมาะกับคนที่ใช้ DCA เป็นประจำ',
  'รองรับวิธีคิดแบบ ETF, US stocks, Thai funds และ RMF',
  'ใช้ร่วมกับ Google Sheets หรือ Excel ได้ง่าย',
  'ให้ความสำคัญกับ privacy และไม่เชื่อม broker',
]

export const betaCtas = [
  {
    title: 'เข้าร่วม Beta',
    description: 'ลงชื่อไว้หากอยากลองใช้ Aequitas กับพอร์ตจริงของตัวเอง',
    href: '#waitlist',
    style: 'primary',
  },
  {
    title: 'ลอง Beginner Mode',
    description: 'ลองเส้นทางเริ่มต้นเพื่อดูภาพรวมประสบการณ์จริงของผู้ใช้ใหม่',
    href: '/beginner',
    style: 'secondary',
  },
  {
    title: 'ขอ Demo',
    description: 'บอก use case ของคุณไว้ แล้วค่อยนัดดู demo ที่ใกล้กับการใช้งานจริง',
    href: '#waitlist',
    style: 'secondary',
  },
]

export const proofPoints = [
  'Built for Thai investors who use DCA, ETF, US stocks, Thai funds, RMF, and Google Sheets',
  'Designed for people who want a calmer portfolio planner, not a trading terminal',
  'Privacy-first approach: no broker connection, no auto trade, no forced sync',
]
