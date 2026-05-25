import { formatCurrency } from './beginnerData.js'

export const PORTFOLIO_STORAGE_KEY = 'aequitas-portfolio-core:v1'

const DEFAULT_CATEGORIES = [
  { id: 'cash-buffer', title: 'เงินพักและสภาพคล่อง', description: 'เงินที่ช่วยให้พอร์ตไม่กดดันเกินไป' },
  { id: 'thai-core', title: 'แกนหลักตลาดไทย', description: 'ส่วนที่ใช้เกาะการเติบโตระยะยาวในไทย' },
  { id: 'global-growth', title: 'โอกาสเติบโตต่างประเทศ', description: 'ช่วยกระจายออกไปนอกตลาดไทย' },
  { id: 'stable-income', title: 'ส่วนที่ช่วยให้พอร์ตนิ่งขึ้น', description: 'เหมาะกับคนที่อยากถือแบบสบายใจขึ้น' },
  { id: 'defense', title: 'สินทรัพย์ป้องกันความกังวล', description: 'ตัวช่วยลดแรงกระแทกในวันที่ลังเล' },
]

const DEFAULT_ASSET_TYPES = [
  { id: 'cash', title: 'เงินสด / เงินฝาก', categoryId: 'cash-buffer', currency: 'THB' },
  { id: 'thai-equity', title: 'หุ้นไทย', categoryId: 'thai-core', currency: 'THB' },
  { id: 'fund', title: 'กองทุนรวม', categoryId: 'stable-income', currency: 'THB' },
  { id: 'global', title: 'สินทรัพย์ต่างประเทศ', categoryId: 'global-growth', currency: 'USD' },
  { id: 'gold', title: 'ทอง / สินทรัพย์ป้องกันความเสี่ยง', categoryId: 'defense', currency: 'THB' },
]

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

function parseNumber(value) {
  if (value === null || value === undefined) {
    return 0
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }

  const normalized = String(value).replace(/[^0-9.-]/g, '')
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

function normalizeHeader(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
}

function inferHeaderKey(columns) {
  const normalized = columns.map((column) => ({
    raw: column,
    normalized: normalizeHeader(column),
  }))

  function findColumn(matchers) {
    const match = normalized.find((column) =>
      matchers.some((matcher) => column.normalized.includes(matcher)),
    )

    return match?.raw || ''
  }

  return {
    name: findColumn(['ชื่อ', 'name', 'asset', 'symbol', 'ticker', 'รายการ']) || columns[0] || '',
    quantity: findColumn(['จำนวน', 'qty', 'unit', 'share']),
    marketValue: findColumn(['มูลค่า', 'value', 'market', 'amount', 'total']),
    costBasis: findColumn(['ต้นทุน', 'cost', 'ลงทุน', 'ทุน']),
    currency: findColumn(['currency', 'สกุล']),
    account: findColumn(['account', 'บัญชี', 'portfolio']),
    assetType: findColumn(['asset type', 'ประเภท', 'สินทรัพย์']),
    category: findColumn(['category', 'หมวด']),
    price: findColumn(['price', 'ราคา']),
  }
}

function inferAssetTypeFromText(text, fallbackAssetTypes) {
  const value = normalizeHeader(text)

  if (!value) {
    return fallbackAssetTypes[0] || 'cash'
  }

  if (value.includes('gold') || value.includes('ทอง')) {
    return 'gold'
  }

  if (value.includes('global') || value.includes('usd') || value.includes('ต่างประเทศ')) {
    return 'global'
  }

  if (value.includes('fund') || value.includes('กองทุน')) {
    return 'fund'
  }

  if (value.includes('cash') || value.includes('deposit') || value.includes('เงินสด') || value.includes('เงินฝาก')) {
    return 'cash'
  }

  if (value.includes('หุ้น') || value.includes('equity') || value.includes('set')) {
    return 'thai-equity'
  }

  return fallbackAssetTypes[0] || 'fund'
}

function buildTargetAllocation(riskLevel, assetTypes) {
  const selected = assetTypes.length ? assetTypes : ['fund', 'cash']
  const weightsByRisk = {
    calm: {
      'cash-buffer': 25,
      'thai-core': 20,
      'global-growth': 15,
      'stable-income': 25,
      defense: 15,
    },
    balanced: {
      'cash-buffer': 15,
      'thai-core': 25,
      'global-growth': 25,
      'stable-income': 20,
      defense: 15,
    },
    growth: {
      'cash-buffer': 10,
      'thai-core': 25,
      'global-growth': 35,
      'stable-income': 15,
      defense: 15,
    },
  }

  const base = weightsByRisk[riskLevel] || weightsByRisk.balanced
  const selectedCategoryIds = new Set(
    DEFAULT_ASSET_TYPES.filter((item) => selected.includes(item.id)).map((item) => item.categoryId),
  )

  const filtered = Object.entries(base).filter(([categoryId]) => selectedCategoryIds.has(categoryId))
  const totalWeight = filtered.reduce((sum, [, weight]) => sum + weight, 0) || 1

  return filtered.map(([categoryId, weight]) => ({
    id: createId('target'),
    categoryId,
    targetPercent: Math.round((weight / totalWeight) * 100),
  }))
}

function buildWatchlistItems(assetTypes) {
  const defaults = [
    {
      id: createId('watch'),
      name: 'SET50 ETF',
      assetTypeId: 'thai-equity',
      note: 'ใช้ดูภาพรวมตลาดไทยแบบเข้าใจง่าย',
      status: assetTypes.includes('thai-equity') ? 'กำลังดู' : 'แนะนำ',
    },
    {
      id: createId('watch'),
      name: 'Global Equity Fund',
      assetTypeId: 'global',
      note: 'ช่วยกระจายไปต่างประเทศโดยไม่ต้องเลือกหลายตัว',
      status: assetTypes.includes('global') ? 'กำลังดู' : 'แนะนำ',
    },
    {
      id: createId('watch'),
      name: 'Gold Saver',
      assetTypeId: 'gold',
      note: 'ใช้เฝ้าดูเป็นตัวช่วยเพิ่มความสบายใจ',
      status: assetTypes.includes('gold') ? 'กำลังดู' : 'แนะนำ',
    },
  ]

  return defaults.filter((item) => assetTypes.includes(item.assetTypeId) || item.assetTypeId === 'thai-equity')
}

function buildJournalEntries(goals, riskLabel) {
  return [
    {
      id: createId('journal'),
      title: 'เหตุผลที่เริ่มลงทุน',
      detail: goals.length
        ? `เริ่มต้นเพื่อ ${goals.join(' และ ')} โดยอยากทำทุกอย่างให้เป็นระบบและไม่กดดันตัวเอง`
        : 'เริ่มต้นเพื่อค่อย ๆ สร้างความมั่นคงให้ชีวิตในระยะยาว',
      createdAt: new Date().toISOString(),
    },
    {
      id: createId('journal'),
      title: 'จังหวะที่อยากยึดไว้',
      detail: riskLabel
        ? `หากตลาดแกว่ง จะเตือนตัวเองว่าฉันเลือกแนวทางแบบ "${riskLabel}" ไว้แล้ว`
        : 'ถ้าตลาดผันผวน จะกลับมาดูแผนเดิมก่อนตัดสินใจเพิ่ม',
      createdAt: new Date().toISOString(),
    },
  ]
}

export function createEmptyPortfolio() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    accounts: [],
    holdings: [],
    assetTypes: DEFAULT_ASSET_TYPES,
    categories: DEFAULT_CATEGORIES,
    targetAllocation: [],
    journalEntries: [],
    watchlistItems: [],
    aiSnapshots: [],
    betaFeedback: [],
    monthlyDca: 0,
  }
}

export function createPortfolioSeed({ goals = [], riskLevel = '', riskLabel = '', monthlyDca = 0, assetTypes = [] }) {
  const portfolio = createEmptyPortfolio()

  return {
    ...portfolio,
    accounts: [
      {
        id: createId('account'),
        name: 'บัญชีลงทุนหลัก',
        provider: 'Aequitas Local',
        currency: 'THB',
        note: 'ข้อมูลอยู่ในเครื่องของคุณเท่านั้น',
      },
    ],
    targetAllocation: buildTargetAllocation(riskLevel, assetTypes),
    journalEntries: buildJournalEntries(goals, riskLabel),
    watchlistItems: buildWatchlistItems(assetTypes),
    aiSnapshots: [],
    monthlyDca,
  }
}

export function createSamplePortfolio() {
  const portfolio = createPortfolioSeed({
    goals: ['สร้างความมั่นคงให้ครอบครัว', 'เก็บระยะยาวเพื่ออนาคต'],
    riskLevel: 'balanced',
    riskLabel: 'รับได้บ้างถ้ามีเหตุผล',
    monthlyDca: 5000,
    assetTypes: ['fund', 'thai-equity', 'global', 'gold'],
  })

  const accountId = portfolio.accounts[0].id

  return {
    ...portfolio,
    holdings: [
      {
        id: createId('holding'),
        accountId,
        name: 'กองทุนหุ้นไทยพื้นฐานดี',
        symbol: 'TH Equity Fund',
        assetTypeId: 'fund',
        categoryId: 'stable-income',
        quantity: 12,
        currency: 'THB',
        marketValue: 18500,
        costBasis: 17200,
        averageCost: 1433,
        source: 'sample',
        importedAt: new Date().toISOString(),
      },
      {
        id: createId('holding'),
        accountId,
        name: 'SET50 ETF',
        symbol: 'SET50 ETF',
        assetTypeId: 'thai-equity',
        categoryId: 'thai-core',
        quantity: 20,
        currency: 'THB',
        marketValue: 22000,
        costBasis: 21000,
        averageCost: 1050,
        source: 'sample',
        importedAt: new Date().toISOString(),
      },
      {
        id: createId('holding'),
        accountId,
        name: 'Global Equity Fund',
        symbol: 'Global Equity Fund',
        assetTypeId: 'global',
        categoryId: 'global-growth',
        quantity: 9,
        currency: 'USD',
        marketValue: 26500,
        costBasis: 24000,
        averageCost: 2667,
        source: 'sample',
        importedAt: new Date().toISOString(),
      },
      {
        id: createId('holding'),
        accountId,
        name: 'Gold Saver',
        symbol: 'Gold Saver',
        assetTypeId: 'gold',
        categoryId: 'defense',
        quantity: 5,
        currency: 'THB',
        marketValue: 9500,
        costBasis: 9200,
        averageCost: 1840,
        source: 'sample',
        importedAt: new Date().toISOString(),
      },
    ],
    aiSnapshots: [
      {
        id: createId('snapshot'),
        title: 'ตัวอย่างสรุปพอร์ตเดือนนี้',
        note: 'ใช้ดูรูปแบบการบันทึกสรุปจาก AI',
        content:
          'พอร์ตตอนนี้กระจายได้ดีขึ้นแล้ว โดยมีแกนหลักทั้งไทยและต่างประเทศ สิ่งที่ควรโฟกัสคือเติมส่วนที่ยังต่ำกว่าเป้าหมายแบบค่อยเป็นค่อยไป และทบทวนว่าจังหวะการลงทุนยังตรงกับความสบายใจของตัวเองอยู่หรือไม่',
        createdAt: new Date().toISOString(),
      },
    ],
    betaFeedback: [],
  }
}

export function mapImportPreviewToPortfolio(preview, profile) {
  const basePortfolio = createPortfolioSeed(profile)
  const headerKeys = inferHeaderKey(preview.columns)
  const assetTypeLookup = Object.fromEntries(basePortfolio.assetTypes.map((item) => [item.id, item]))
  const primaryAccountId = basePortfolio.accounts[0]?.id || createId('account')
  const accountNameMap = new Map()
  const holdings = []

  preview.rows.forEach((row, index) => {
    const name = String(row[headerKeys.name] || `รายการ ${index + 1}`).trim()
    const quantity = parseNumber(row[headerKeys.quantity]) || 1
    const price = parseNumber(row[headerKeys.price])
    const marketValue = parseNumber(row[headerKeys.marketValue]) || quantity * price
    const costBasis = parseNumber(row[headerKeys.costBasis]) || marketValue
    const inferredType = inferAssetTypeFromText(
      row[headerKeys.assetType] || row[headerKeys.category] || name,
      profile.assetTypes,
    )
    const assetTypeMeta = assetTypeLookup[inferredType] || assetTypeLookup.fund
    const accountName = String(row[headerKeys.account] || 'บัญชีลงทุนหลัก').trim()

    if (!accountNameMap.has(accountName)) {
      accountNameMap.set(accountName, createId('account'))
    }

    holdings.push({
      id: createId('holding'),
      accountId: accountName ? accountNameMap.get(accountName) : primaryAccountId,
      name,
      symbol: String(row[headerKeys.name] || '').trim(),
      assetTypeId: assetTypeMeta.id,
      categoryId: assetTypeMeta.categoryId,
      quantity,
      currency: String(row[headerKeys.currency] || assetTypeMeta.currency || 'THB').trim() || 'THB',
      marketValue: marketValue || costBasis,
      costBasis,
      averageCost: quantity ? costBasis / quantity : costBasis,
      source: 'manual-import',
      importedAt: new Date().toISOString(),
    })
  })

  const extraAccounts = [...accountNameMap.entries()].map(([name, id]) => ({
    id,
    name,
    provider: 'นำเข้าจากตาราง',
    currency: 'THB',
    note: 'ยืนยันโดยผู้ใช้แล้ว',
  }))

  return {
    ...basePortfolio,
    accounts: extraAccounts.length ? extraAccounts : basePortfolio.accounts,
    holdings,
    updatedAt: new Date().toISOString(),
  }
}

function aggregateBy(items, valueKey, labelMap) {
  const total = items.reduce((sum, item) => sum + item[valueKey], 0)
  const grouped = items.reduce((accumulator, item) => {
    const bucket = accumulator.get(item.groupId) || {
      id: item.groupId,
      title: labelMap[item.groupId] || item.groupId,
      value: 0,
    }
    bucket.value += item[valueKey]
    accumulator.set(item.groupId, bucket)
    return accumulator
  }, new Map())

  return [...grouped.values()]
    .map((item) => ({
      ...item,
      weight: total ? (item.value / total) * 100 : 0,
    }))
    .sort((a, b) => b.value - a.value)
}

export function calculatePortfolioSummary(portfolio) {
  const holdings = portfolio.holdings || []
  const categoryMap = Object.fromEntries((portfolio.categories || []).map((item) => [item.id, item.title]))
  const assetTypeMap = Object.fromEntries((portfolio.assetTypes || []).map((item) => [item.id, item.title]))
  const totalMarketValue = holdings.reduce((sum, holding) => sum + holding.marketValue, 0)
  const totalCostBasis = holdings.reduce((sum, holding) => sum + holding.costBasis, 0)
  const totalGainLoss = totalMarketValue - totalCostBasis

  const byCategory = aggregateBy(
    holdings.map((holding) => ({ groupId: holding.categoryId, marketValue: holding.marketValue })),
    'marketValue',
    categoryMap,
  )
  const byAssetType = aggregateBy(
    holdings.map((holding) => ({ groupId: holding.assetTypeId, marketValue: holding.marketValue })),
    'marketValue',
    assetTypeMap,
  )
  const byCurrency = aggregateBy(
    holdings.map((holding) => ({ groupId: holding.currency || 'THB', marketValue: holding.marketValue })),
    'marketValue',
    {},
  )

  const currentCategoryWeight = Object.fromEntries(byCategory.map((item) => [item.id, item.weight]))
  const targetVsCurrent = (portfolio.targetAllocation || []).map((target) => {
    const currentPercent = currentCategoryWeight[target.categoryId] || 0
    const difference = target.targetPercent - currentPercent

    return {
      categoryId: target.categoryId,
      title: categoryMap[target.categoryId] || target.categoryId,
      currentPercent,
      targetPercent: target.targetPercent,
      difference,
    }
  })

  const totalUnderweight = targetVsCurrent
    .filter((item) => item.difference > 0)
    .reduce((sum, item) => sum + item.difference, 0)

  const monthlyDcaSuggestions = targetVsCurrent
    .filter((item) => item.difference > 0)
    .map((item) => ({
      ...item,
      suggestedAmount:
        totalUnderweight && portfolio.monthlyDca
          ? Math.round((item.difference / totalUnderweight) * portfolio.monthlyDca)
          : 0,
    }))

  return {
    totalMarketValue,
    totalCostBasis,
    totalGainLoss,
    gainLossPercent: totalCostBasis ? (totalGainLoss / totalCostBasis) * 100 : 0,
    byCategory,
    byAssetType,
    byCurrency,
    targetVsCurrent,
    monthlyDcaSuggestions,
    holdingCount: holdings.length,
    accountCount: (portfolio.accounts || []).length,
  }
}

export function buildPortfolioPrompt({ portfolio, summary, goals = [], riskLabel = '' }) {
  const holdingsSummary = portfolio.holdings
    .slice(0, 8)
    .map(
      (holding, index) =>
        `${index + 1}. ${holding.name} • ${holding.quantity} หน่วย • มูลค่า ${formatCurrency(holding.marketValue)}`,
    )
    .join('\n')

  const categorySummary = summary.byCategory
    .map(
      (item, index) =>
        `${index + 1}. ${item.title} ${item.weight.toFixed(0)}% หรือประมาณ ${formatCurrency(item.value)}`,
    )
    .join('\n')

  const targetSummary = summary.targetVsCurrent
    .map(
      (item, index) =>
        `${index + 1}. ${item.title} ตอนนี้ ${item.currentPercent.toFixed(0)}% เป้าหมาย ${item.targetPercent.toFixed(0)}%`,
    )
    .join('\n')

  const dcaSummary = summary.monthlyDcaSuggestions.length
    ? summary.monthlyDcaSuggestions
        .map(
          (item, index) =>
            `${index + 1}. เติมหมวด ${item.title} ประมาณ ${formatCurrency(item.suggestedAmount)}`,
        )
        .join('\n')
    : 'ยังไม่มีหมวดที่ต่ำกว่าเป้าชัดเจนในตอนนี้'

  const watchlistSummary = portfolio.watchlistItems.length
    ? portfolio.watchlistItems
        .map((item, index) => `${index + 1}. ${item.name} • ${item.note}`)
        .join('\n')
    : 'ยังไม่มี watchlist'

  const journalSummary = portfolio.journalEntries.length
    ? portfolio.journalEntries.map((item, index) => `${index + 1}. ${item.title}: ${item.detail}`).join('\n')
    : 'ยังไม่มีบันทึก'

  return [
    'ช่วยสรุปพอร์ตนี้สำหรับนักลงทุนมือใหม่ในไทย โดยใช้ภาษาไทยแบบเรียบง่าย อ่านแล้วสบายใจ และไม่มีศัพท์เทคนิคเยอะ',
    '',
    'ข้อมูลตั้งต้นของฉัน',
    `- เป้าหมายหลัก: ${goals.length ? goals.join(', ') : 'ยังไม่ได้ระบุ'}`,
    `- จังหวะที่สบายใจ: ${riskLabel || 'ยังไม่ได้ระบุ'}`,
    `- งบลงทุนแบบ DCA ต่อเดือน: ${formatCurrency(portfolio.monthlyDca || 0)}`,
    '',
    'ภาพรวมพอร์ต',
    `- มูลค่าพอร์ตรวม: ${formatCurrency(summary.totalMarketValue)}`,
    `- ต้นทุนรวมโดยประมาณ: ${formatCurrency(summary.totalCostBasis)}`,
    `- กำไร/ขาดทุนรวมโดยประมาณ: ${formatCurrency(summary.totalGainLoss)}`,
    `- จำนวนรายการที่ถืออยู่: ${summary.holdingCount} รายการ`,
    '',
    'รายการถือครองโดยสรุป',
    holdingsSummary || 'ยังไม่มีข้อมูล',
    '',
    'สัดส่วนพอร์ตตามหมวด',
    categorySummary || 'ยังไม่มีข้อมูล',
    '',
    'เทียบเป้าหมายกับสัดส่วนปัจจุบัน',
    targetSummary || 'ยังไม่มีข้อมูล',
    '',
    'สิ่งที่ควรโฟกัสสำหรับ DCA เดือนนี้',
    dcaSummary,
    '',
    'Watchlist ที่กำลังดู',
    watchlistSummary,
    '',
    'บันทึกที่อยากให้ใช้ประกอบการวิเคราะห์',
    journalSummary,
    '',
    'ช่วยตอบกลับเป็น 4 ส่วน',
    '1. ภาพรวมพอร์ตตอนนี้',
    '2. จุดที่ทำได้ดี',
    '3. จุดที่ควรระวังหรือค่อย ๆ ปรับ',
    '4. เดือนนี้ควรทำอะไรบ้างแบบเป็นข้อสั้น ๆ',
    '',
    'AI เป็นผู้ช่วยวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน และผู้ใช้ต้องตัดสินใจเอง',
  ].join('\n')
}

export function isPortfolioShapeValid(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray(value.accounts) &&
      Array.isArray(value.holdings) &&
      Array.isArray(value.assetTypes) &&
      Array.isArray(value.categories) &&
      Array.isArray(value.targetAllocation) &&
      Array.isArray(value.journalEntries) &&
      Array.isArray(value.watchlistItems) &&
      Array.isArray(value.aiSnapshots),
  )
}
