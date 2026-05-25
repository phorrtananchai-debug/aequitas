export const navItems = [
  { label: 'Why Aequitas', href: '#approach' },
  { label: 'Beta', href: '#beta-cta' },
  { label: 'Waitlist', href: '#waitlist' },
  { label: 'Privacy', href: '#disclaimer' },
]

export const metrics = [
  {
    label: 'Data handling',
    value: 'Local-first',
    detail: 'วางแผนพอร์ตและเก็บบันทึกไว้ในเครื่องของคุณก่อน ไม่ต้องเชื่อมโบรกเกอร์',
  },
  {
    label: 'Workflow',
    value: 'Human-confirmed',
    detail: 'AI ช่วยสรุปและจัดระเบียบความคิด แต่ทุกการตัดสินใจยังอยู่ที่ผู้ใช้',
  },
  {
    label: 'Setup style',
    value: 'No API',
    detail: 'เริ่มจาก Google Sheets, Excel, และข้อมูลที่คุณมีอยู่แล้ว โดยไม่ต้องตั้งค่าซับซ้อน',
  },
]

export const principles = [
  {
    eyebrow: 'No-API AI Investment OS',
    title: 'Aequitas ออกแบบมาสำหรับคนที่อยากใช้ AI จัดระเบียบการลงทุน โดยไม่ต้องเปิดสิทธิ์ข้อมูลให้ระบบภายนอก',
    description:
      'สำหรับนักลงทุนที่ติดตามพอร์ตผ่าน DCA, ETF, US stocks, Thai funds, RMF หรือชีตส่วนตัวอยู่แล้ว และอยากได้พื้นที่ที่สงบกว่าเดิมในการคิดและทบทวน',
    items: [
      'ไม่เชื่อม broker account',
      'ไม่เป็น trading bot',
      'ไม่ใช่คำแนะนำการลงทุนส่วนบุคคล',
    ],
  },
  {
    eyebrow: 'Beginner-safe flow',
    title: 'โหมดเริ่มต้นช่วยให้ผู้ใช้ใหม่ค่อย ๆ เข้าใจพอร์ตของตัวเองได้โดยไม่ต้องพึ่งหน้าจอการเงินแบบกดดัน',
    description:
      'ภาษาที่ใช้ถูกตั้งใจให้เป็นมิตร สุภาพ และชัดเจน พร้อมโครงสำหรับ AI prompt, journal, allocation check และ monthly planning ในแบบที่อ่านสบาย',
    items: [
      'เริ่มจากข้อมูลที่ผู้ใช้มีอยู่แล้ว',
      'AI-assisted แต่ผู้ใช้ยืนยันเองทุกครั้ง',
      'ออกแบบให้เหมาะกับมือถือและการใช้งานจริงในชีวิตประจำวัน',
    ],
  },
]

export const betaHighlights = [
  'เหมาะกับคนที่ใช้ DCA เป็นประจำ',
  'รองรับวิธีคิดแบบ ETF, US stocks, Thai funds, RMF',
  'ใช้ร่วมกับ Google Sheets หรือ Excel ได้ง่าย',
  'ให้ความสำคัญกับ privacy และไม่เชื่อม broker',
]

export const betaCtas = [
  {
    title: 'Join Beta',
    description: 'เข้าร่วม waitlist หากอยากลองใช้ Aequitas กับพอร์ตจริงของตัวเอง',
    href: '#waitlist',
    style: 'primary',
  },
  {
    title: 'Try Beginner Mode',
    description: 'ลองเส้นทางเริ่มต้นและดูประสบการณ์จริงของผู้ใช้ใหม่ก่อน',
    href: '/beginner',
    style: 'secondary',
  },
  {
    title: 'Request Demo',
    description: 'บอกทีมว่าคุณอยากดู use case แบบไหน เพื่อเตรียม demo ให้ใกล้กับงานจริง',
    href: '#waitlist',
    style: 'secondary',
  },
]

export const proofPoints = [
  'Built for Thai investors who use DCA, ETF, US stocks, Thai funds, RMF, and Google Sheets',
  'Designed for people who want a calmer portfolio planner, not a trading terminal',
  'Privacy-first approach: no broker connection, no auto trade, no forced sync',
]
