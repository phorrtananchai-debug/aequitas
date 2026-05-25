import {
  PORTFOLIO_STORAGE_KEY,
  createEmptyPortfolio,
  isPortfolioShapeValid,
} from './portfolioCore.js'

export function loadPortfolioFromStorage() {
  if (typeof window === 'undefined') {
    return createEmptyPortfolio()
  }

  try {
    const saved = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY)

    if (!saved) {
      return createEmptyPortfolio()
    }

    const parsed = JSON.parse(saved)
    return isPortfolioShapeValid(parsed) ? parsed : createEmptyPortfolio()
  } catch {
    return createEmptyPortfolio()
  }
}

export function savePortfolioToStorage(portfolio) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(
    PORTFOLIO_STORAGE_KEY,
    JSON.stringify({
      ...portfolio,
      updatedAt: new Date().toISOString(),
    }),
  )
}

export function exportPortfolioBackup(portfolio) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      storageKey: PORTFOLIO_STORAGE_KEY,
      portfolio,
    },
    null,
    2,
  )
}

export function importPortfolioBackup(rawText) {
  try {
    const parsed = JSON.parse(rawText)
    const portfolio = parsed.portfolio || parsed

    if (!isPortfolioShapeValid(portfolio)) {
      return {
        ok: false,
        message: 'ไฟล์สำรองนี้ไม่ตรงกับรูปแบบของ Aequitas',
      }
    }

    return {
      ok: true,
      portfolio: {
        ...portfolio,
        updatedAt: new Date().toISOString(),
      },
    }
  } catch {
    return {
      ok: false,
      message: 'อ่านไฟล์สำรองไม่สำเร็จ กรุณาตรวจสอบว่าข้อมูลครบถ้วน',
    }
  }
}
