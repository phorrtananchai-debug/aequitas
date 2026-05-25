import { startTransition, useEffect, useState } from 'react'
import {
  assetTypeOptions,
  goalOptions,
  importMethodOptions,
  parseImportedText,
  riskOptions,
} from './beginnerData.js'
import {
  buildPortfolioPrompt,
  calculatePortfolioSummary,
  createEmptyPortfolio,
  createSamplePortfolio,
  mapImportPreviewToPortfolio,
} from './portfolioCore.js'
import {
  exportPortfolioBackup,
  importPortfolioBackup,
  loadPortfolioFromStorage,
  savePortfolioToStorage,
} from './portfolioStorage.js'
import { BeginnerOnboardingContext } from './useBeginnerOnboarding.js'

const STORAGE_KEY = 'aequitas-beginner-onboarding:v1'
const FINAL_STEP_INDEX = 8

function getLabelById(options, ids) {
  return options
    .filter((option) => ids.includes(option.id))
    .map((option) => option.title)
}

function buildInitialState() {
  return {
    currentStep: 0,
    goals: [],
    riskLevel: '',
    monthlyDca: 3000,
    assetTypes: [],
    importMethod: 'paste',
    importText: '',
    importPreview: {
      columns: [],
      rows: [],
      totalRows: 0,
    },
    importConfirmed: false,
  }
}

export function BeginnerOnboardingProvider({ children }) {
  const [state, setState] = useState(() => {
    if (typeof window === 'undefined') {
      return buildInitialState()
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)

      if (!saved) {
        return buildInitialState()
      }

      return {
        ...buildInitialState(),
        ...JSON.parse(saved),
      }
    } catch {
      return buildInitialState()
    }
  })
  const [portfolio, setPortfolio] = useState(() => loadPortfolioFromStorage())

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    savePortfolioToStorage(portfolio)
  }, [portfolio])

  const goalLabels = getLabelById(goalOptions, state.goals)
  const assetLabels = getLabelById(assetTypeOptions, state.assetTypes)
  const riskLabel = riskOptions.find((option) => option.id === state.riskLevel)?.title || ''
  const importMethodLabel =
    importMethodOptions.find((option) => option.id === state.importMethod)?.title || ''
  const portfolioSummary = calculatePortfolioSummary(portfolio)

  function setCurrentStep(step) {
    startTransition(() => {
      setState((current) => ({
        ...current,
        currentStep: Math.max(0, Math.min(FINAL_STEP_INDEX, step)),
      }))
    })
  }

  function updateField(field, value) {
    setState((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function toggleSelection(field, value) {
    setState((current) => {
      const list = current[field]
      const nextList = list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]

      return {
        ...current,
        [field]: nextList,
      }
    })
  }

  function updateImportText(text) {
    setState((current) => ({
      ...current,
      importText: text,
      importPreview: parseImportedText(text),
      importConfirmed: false,
    }))
  }

  function confirmImport() {
    setPortfolio(
      mapImportPreviewToPortfolio(state.importPreview, {
        goals: goalLabels,
        riskLevel: state.riskLevel,
        riskLabel,
        monthlyDca: state.monthlyDca,
        assetTypes: state.assetTypes,
      }),
    )
    setState((current) => ({
      ...current,
      importConfirmed: true,
      currentStep: FINAL_STEP_INDEX,
    }))
  }

  function resetOnboarding() {
    const initial = buildInitialState()
    setState(initial)
    setPortfolio(createEmptyPortfolio())
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
  }

  function restartOnboarding() {
    setState(() => ({
      ...buildInitialState(),
      currentStep: 0,
    }))
  }

  function addAiSnapshot({ title, note, content }) {
    const trimmedContent = content.trim()

    if (!trimmedContent) {
      return {
        ok: false,
        message: 'กรุณาวางสรุปจาก AI ก่อนบันทึก',
      }
    }

    const snapshot = {
      id: `snapshot-${Date.now()}`,
      title: title.trim() || 'สรุปจาก AI ล่าสุด',
      note: note.trim(),
      content: trimmedContent,
      createdAt: new Date().toISOString(),
    }

    setPortfolio((current) => ({
      ...current,
      aiSnapshots: [snapshot, ...current.aiSnapshots].slice(0, 24),
      updatedAt: new Date().toISOString(),
    }))

    return {
      ok: true,
      snapshot,
    }
  }

  function restorePortfolioBackup(rawText) {
    const result = importPortfolioBackup(rawText)

    if (result.ok) {
      setPortfolio(result.portfolio)
      setState((current) => ({
        ...current,
        currentStep: FINAL_STEP_INDEX,
        importConfirmed: true,
      }))
    }

    return result
  }

  function loadSamplePortfolio() {
    setPortfolio(createSamplePortfolio())
    setState((current) => ({
      ...current,
      currentStep: FINAL_STEP_INDEX,
      importConfirmed: true,
    }))
  }

  function addJournalEntry({ title, detail }) {
    if (!detail.trim()) {
      return {
        ok: false,
        message: 'ลองเขียนความคิดสั้น ๆ เกี่ยวกับเป้าหมายหรือสิ่งที่อยากจำไว้ก่อน',
      }
    }

    const entry = {
      id: `journal-${Date.now()}`,
      title: title.trim() || 'บันทึกจากผู้ใช้',
      detail: detail.trim(),
      createdAt: new Date().toISOString(),
    }

    setPortfolio((current) => ({
      ...current,
      journalEntries: [entry, ...current.journalEntries].slice(0, 20),
      updatedAt: new Date().toISOString(),
    }))

    return {
      ok: true,
      entry,
    }
  }

  function addBetaFeedback({ type, message }) {
    if (!message.trim()) {
      return {
        ok: false,
        message: 'เขียนสิ่งที่อยากบอกทีมสักนิดก่อนส่ง',
      }
    }

    const feedbackItem = {
      id: `feedback-${Date.now()}`,
      type,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }

    setPortfolio((current) => ({
      ...current,
      betaFeedback: [feedbackItem, ...(current.betaFeedback || [])].slice(0, 20),
      updatedAt: new Date().toISOString(),
    }))

    return {
      ok: true,
      feedbackItem,
    }
  }

  const value = {
    state,
    portfolio,
    portfolioSummary,
    goalLabels,
    assetLabels,
    riskLabel,
    importMethodLabel,
    promptText: buildPortfolioPrompt({
      portfolio: {
        ...portfolio,
        monthlyDca: portfolio.monthlyDca || state.monthlyDca || 0,
      },
      summary: portfolioSummary,
      goals: goalLabels,
      riskLabel,
    }),
    exportBackupText: exportPortfolioBackup(portfolio),
    setCurrentStep,
    updateField,
    toggleSelection,
    updateImportText,
    confirmImport,
    resetOnboarding,
    addAiSnapshot,
    restorePortfolioBackup,
    loadSamplePortfolio,
    addJournalEntry,
    addBetaFeedback,
    restartOnboarding,
  }

  return (
    <BeginnerOnboardingContext.Provider value={value}>
      {children}
    </BeginnerOnboardingContext.Provider>
  )
}
