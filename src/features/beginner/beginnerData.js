export const onboardingSteps = [
  'ยินดีต้อนรับ',
  'เป้าหมายการลงทุน',
  'ความสบายใจกับความผันผวน',
  'งบลงทุนต่อเดือน',
  'สินทรัพย์ที่มีอยู่ตอนนี้',
  'วิธีนำเข้าข้อมูล',
  'วางข้อมูลจาก Excel',
  'ตรวจสอบก่อนนำเข้า',
  'ภาพรวมพอร์ตเริ่มต้น',
]

export const goalOptions = [
  {
    id: 'retirement',
    title: 'เก็บระยะยาวเพื่ออนาคต',
    description: 'เหมาะถ้าคุณอยากค่อย ๆ สะสมและให้เงินเติบโตไปพร้อมเวลา',
  },
  {
    id: 'wealth',
    title: 'สร้างความมั่นคงให้ครอบครัว',
    description: 'โฟกัสที่การจัดเงินให้เป็นระบบและไม่กดดันตัวเองมากเกินไป',
  },
  {
    id: 'first-million',
    title: 'ตั้งเป้าก้อนแรกของชีวิต',
    description: 'ช่วยให้เห็นภาพว่าควรเริ่มจากจำนวนเท่าไรและเดินไปอย่างสม่ำเสมอ',
  },
]

export const riskOptions = [
  {
    id: 'calm',
    title: 'ขอแบบนิ่ง ๆ',
    description: 'ถ้าขึ้นลงแรงแล้วไม่สบายใจ เราจะเน้นจังหวะที่ค่อยเป็นค่อยไป',
  },
  {
    id: 'balanced',
    title: 'รับได้บ้างถ้ามีเหตุผล',
    description: 'ต้องการสมดุลระหว่างการเติบโตและความสบายใจ',
  },
  {
    id: 'growth',
    title: 'รับการแกว่งได้เพื่อโตระยะยาว',
    description: 'พร้อมเห็นราคาขึ้นลงมากขึ้น ถ้าภาพรวมยังไปในทางที่ตั้งใจไว้',
  },
]

export const dcaPresets = [1000, 3000, 5000, 10000, 15000]

export const assetTypeOptions = [
  { id: 'cash', title: 'เงินสด / เงินฝาก', description: 'เงินที่พร้อมใช้หรือพักไว้ก่อนลงทุน' },
  { id: 'thai-equity', title: 'หุ้นไทย', description: 'หุ้นที่ถือผ่านแอปหรือโบรกเกอร์ในไทย' },
  { id: 'fund', title: 'กองทุนรวม', description: 'กองทุนที่ค่อย ๆ สะสมทุกเดือน' },
  { id: 'global', title: 'สินทรัพย์ต่างประเทศ', description: 'เช่น กองทุนต่างประเทศหรือหุ้นต่างประเทศ' },
  { id: 'gold', title: 'ทอง / สินทรัพย์ป้องกันความเสี่ยง', description: 'ช่วยเพิ่มความสบายใจในวันที่ตลาดแกว่ง' },
]

export const importMethodOptions = [
  {
    id: 'paste',
    title: 'วางข้อมูลจาก Excel',
    description: 'เหมาะที่สุดถ้ามีข้อมูลอยู่ในตารางแล้วและอยากเริ่มทันที',
  },
  {
    id: 'sheet',
    title: 'วางข้อมูลจาก Google Sheet',
    description: 'คัดลอกจากชีตแล้วนำมาวางได้เหมือนกัน ไม่ต้องตั้งค่าอะไรเพิ่ม',
  },
  {
    id: 'manual',
    title: 'ค่อย ๆ กรอกทีหลัง',
    description: 'เริ่มจากโครงพอร์ตก่อนได้ แล้วค่อยกลับมาเติมข้อมูลจริงภายหลัง',
  },
]

export const monthlyActions = [
  'เติมเงินตามแผน DCA ของเดือนนี้',
  'เช็กว่าสัดส่วนพอร์ตยังใกล้กับเป้าหมายอยู่ไหม',
  'จดสิ่งที่กังวลหรือสิ่งที่ได้เรียนรู้ไว้สั้น ๆ',
]

export const watchlistPreview = [
  { name: 'SET50 ETF', note: 'เหมาะดูภาพรวมตลาดไทยแบบเรียบง่าย', tone: 'นิ่ง' },
  { name: 'Global Equity Fund', note: 'ช่วยกระจายไปต่างประเทศโดยไม่ต้องเลือกหลายตัว', tone: 'เติบโต' },
  { name: 'Gold Saver', note: 'ตัวช่วยเพิ่มความสบายใจเมื่ออยากลดความกังวล', tone: 'ป้องกัน' },
]

export const journalPreview = [
  {
    title: 'เหตุผลที่เริ่มลงทุน',
    detail: 'ฉันอยากมีเงินก้อนที่ดูแลตัวเองและครอบครัวได้ในระยะยาว',
  },
  {
    title: 'กฎที่อยากยึดไว้',
    detail: 'หากตลาดผันผวน จะยังลงทุนตามแผนเดิมก่อนตัดสินใจอะไรเพิ่ม',
  },
]

export function formatCurrency(value) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function parseImportedText(input) {
  const text = input.trim()

  if (!text) {
    return {
      columns: [],
      rows: [],
      totalRows: 0,
    }
  }

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  if (!lines.length) {
    return {
      columns: [],
      rows: [],
      totalRows: 0,
    }
  }

  const delimiter = lines.some((line) => line.includes('\t')) ? '\t' : ','
  const parsedLines = lines.map((line) =>
    line
      .split(delimiter)
      .map((cell) => cell.trim())
      .filter((cell, index, cells) => cell || index < cells.length - 1),
  )

  const firstRow = parsedLines[0]
  const hasHeader = firstRow.every((cell) => Number.isNaN(Number(cell.replace(/[%,$฿\s]/g, ''))))

  const columns = hasHeader
    ? firstRow.map((column, index) => column || `คอลัมน์ ${index + 1}`)
    : firstRow.map((_, index) => `คอลัมน์ ${index + 1}`)

  const bodyRows = hasHeader ? parsedLines.slice(1) : parsedLines

  const rows = bodyRows.map((cells, rowIndex) =>
    columns.reduce(
      (entry, column, columnIndex) => ({
        ...entry,
        id: `${rowIndex}-${columnIndex}`,
        [column]: cells[columnIndex] || '-',
      }),
      {},
    ),
  )

  return {
    columns,
    rows,
    totalRows: rows.length,
  }
}

export function buildPromptExport(state) {
  const goals = state.goals.length ? state.goals.join(', ') : 'ยังไม่ได้เลือก'
  const assets = state.assetTypes.length ? state.assetTypes.join(', ') : 'ยังไม่มีข้อมูล'

  return [
    'ช่วยสรุปพอร์ตสำหรับนักลงทุนมือใหม่ในไทยให้เข้าใจง่าย',
    `เป้าหมายหลัก: ${goals}`,
    `ความสบายใจกับความผันผวน: ${state.riskLabel || 'ยังไม่ได้เลือก'}`,
    `งบลงทุนต่อเดือน: ${formatCurrency(state.monthlyDca)}`,
    `สินทรัพย์ที่มีอยู่: ${assets}`,
    `มีข้อมูลนำเข้าแล้วทั้งหมดประมาณ ${state.importPreview.totalRows || 0} รายการ`,
    'ขอให้ช่วยตอบเป็นภาษาไทยแบบเรียบง่าย พร้อมบอกว่าควรโฟกัสอะไรในเดือนนี้',
  ].join('\n')
}
