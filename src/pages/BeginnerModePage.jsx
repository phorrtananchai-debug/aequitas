import { useState } from 'react'
import { Link } from 'react-router-dom'
import BeginnerDashboard from '../features/beginner/components/BeginnerDashboard.jsx'
import {
  ChoiceCard,
  ChoiceGrid,
  NotePanel,
  ProgressIndicator,
  StepActions,
  StepCard,
} from '../features/beginner/components/OnboardingPrimitives.jsx'
import { BeginnerOnboardingProvider } from '../features/beginner/BeginnerOnboardingContext.jsx'
import {
  assetTypeOptions,
  dcaPresets,
  formatCurrency,
  goalOptions,
  importMethodOptions,
  onboardingSteps,
  riskOptions,
} from '../features/beginner/beginnerData.js'
import { useBeginnerOnboarding } from '../features/beginner/useBeginnerOnboarding.js'

function BeginnerModeContent() {
  const {
    state,
    portfolio,
    portfolioSummary,
    goalLabels,
    assetLabels,
    riskLabel,
    importMethodLabel,
    promptText,
    exportBackupText,
    setCurrentStep,
    updateField,
    toggleSelection,
    updateImportText,
    confirmImport,
    resetOnboarding,
    addAiSnapshot,
    loadSamplePortfolio,
    addJournalEntry,
    addBetaFeedback,
    restartOnboarding,
    restorePortfolioBackup,
  } = useBeginnerOnboarding()
  const [copied, setCopied] = useState(false)
  const [hasCopiedPrompt, setHasCopiedPrompt] = useState(false)
  const [backupActionMessage, setBackupActionMessage] = useState('')
  const [aiSnapshotMessage, setAiSnapshotMessage] = useState('')
  const [aiSnapshotDraft, setAiSnapshotDraft] = useState({
    title: '',
    note: '',
    content: '',
  })
  const [journalDraft, setJournalDraft] = useState({
    title: '',
    detail: '',
  })
  const [journalMessage, setJournalMessage] = useState('')
  const [feedbackDraft, setFeedbackDraft] = useState({
    type: 'general',
    message: '',
  })
  const [feedbackMessage, setFeedbackMessage] = useState('')

  async function handleCopy(value = promptText, shouldSnapshot = true) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      if (shouldSnapshot) {
        setHasCopiedPrompt(true)
      }
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  function handleImportBackup(rawText) {
    if (!rawText.trim()) {
      setBackupActionMessage('')
      return
    }

    const result = restorePortfolioBackup(rawText)
    setBackupActionMessage(result.ok ? 'กู้คืนข้อมูลสำรองเรียบร้อยแล้ว' : result.message)
  }

  function handleImportBackupFile(event) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      handleImportBackup(String(reader.result || ''))
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  function handleExportBackup() {
    const blob = new Blob([exportBackupText], { type: 'application/json' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `aequitas-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    window.URL.revokeObjectURL(url)
    setBackupActionMessage('ส่งออก Local Backup เรียบร้อยแล้ว')
  }

  function handleResetPortfolio() {
    const confirmed = window.confirm('ต้องการรีเซ็ตข้อมูลในเครื่องและกลับไปพอร์ตว่างใช่ไหม')

    if (!confirmed) {
      return
    }

    resetOnboarding()
    setBackupActionMessage('รีเซ็ตข้อมูลในเครื่องเรียบร้อยแล้ว')
  }

  function handleAiSnapshotDraftChange(field, value) {
    setAiSnapshotDraft((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSaveSnapshot() {
    const result = addAiSnapshot(aiSnapshotDraft)
    setAiSnapshotMessage(result.ok ? 'บันทึก AI Snapshot เรียบร้อยแล้ว' : result.message)

    if (result.ok) {
      setAiSnapshotDraft({
        title: '',
        note: '',
        content: '',
      })
    }
  }

  function handleJournalDraftChange(field, value) {
    setJournalDraft((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSaveJournal() {
    const result = addJournalEntry(journalDraft)
    setJournalMessage(result.ok ? 'บันทึก journal เรียบร้อยแล้ว' : result.message)

    if (result.ok) {
      setJournalDraft({
        title: '',
        detail: '',
      })
    }
  }

  function handleFeedbackDraftChange(field, value) {
    setFeedbackDraft((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSendFeedback() {
    const result = addBetaFeedback(feedbackDraft)
    setFeedbackMessage(result.ok ? 'บันทึก Feedback เรียบร้อยแล้ว ขอบคุณมาก' : result.message)

    if (result.ok) {
      setFeedbackDraft({
        type: 'general',
        message: '',
      })
    }
  }

  const checklist = [
    {
      label: 'เพิ่มพอร์ต',
      detail: portfolio.holdings.length ? 'มีข้อมูลพอร์ตแล้ว' : 'เริ่มจากนำเข้าพอร์ตหรือใช้ตัวอย่างพอร์ต',
      done: portfolio.holdings.length > 0,
    },
    {
      label: 'ตรวจ allocation',
      detail: portfolioSummary.byCategory.length ? 'มีสัดส่วนพอร์ตให้ดูแล้ว' : 'เมื่อมีพอร์ตแล้วจะเห็นสัดส่วนตรงนี้',
      done: portfolioSummary.byCategory.length > 0,
    },
    {
      label: 'สร้าง AI prompt',
      detail: portfolio.holdings.length ? 'พร้อมคัดลอกไปให้ AI ช่วยสรุป' : 'เพิ่มพอร์ตก่อน แล้ว Prompt จะมีประโยชน์มากขึ้น',
      done: hasCopiedPrompt,
    },
    {
      label: 'บันทึก AI snapshot',
      detail: portfolio.aiSnapshots.length ? 'มีสรุปจาก AI ถูกบันทึกแล้ว' : 'นำคำตอบจาก AI กลับมาวางแล้วกดบันทึก',
      done: portfolio.aiSnapshots.length > 0,
    },
    {
      label: 'เขียน journal แรก',
      detail: portfolio.journalEntries.length ? 'มีบันทึกสำหรับทบทวนแล้ว' : 'ลองเขียนเหตุผลหรือสิ่งที่อยากยึดไว้สักหนึ่งข้อ',
      done: portfolio.journalEntries.length > 0,
    },
  ]

  const previewRows = state.importPreview.rows.slice(0, 5)

  const dashboardView = (
    <BeginnerDashboard
      state={state}
      portfolio={portfolio}
      portfolioSummary={portfolioSummary}
      goalLabels={goalLabels}
      riskLabel={riskLabel}
      promptText={copied ? 'คัดลอก Prompt เรียบร้อยแล้ว' : promptText}
      onCopyPrompt={handleCopy}
      onRestartOnboarding={restartOnboarding}
      onSaveSnapshot={handleSaveSnapshot}
      onExportBackup={handleExportBackup}
      onImportBackupFile={handleImportBackupFile}
      onResetPortfolio={handleResetPortfolio}
      backupActionMessage={backupActionMessage}
      aiSnapshotDraft={aiSnapshotDraft}
      onAiSnapshotDraftChange={handleAiSnapshotDraftChange}
      aiSnapshotMessage={aiSnapshotMessage}
      checklist={checklist}
      onLoadSample={loadSamplePortfolio}
      journalDraft={journalDraft}
      onJournalDraftChange={handleJournalDraftChange}
      onSaveJournal={handleSaveJournal}
      journalMessage={journalMessage}
      feedbackDraft={feedbackDraft}
      onFeedbackDraftChange={handleFeedbackDraftChange}
      onSendFeedback={handleSendFeedback}
      feedbackMessage={feedbackMessage}
    />
  )

  const steps = [
    {
      eyebrow: 'Welcome',
      title: 'เริ่มจัดพอร์ตแบบค่อย ๆ เข้าใจไปทีละขั้น',
      description:
        'Aequitas จะช่วยจัดข้อมูลตั้งต้นให้เป็นระเบียบก่อน เพื่อให้การลงทุนรู้สึกชัดเจนขึ้นและไม่ต้องเจอหน้าจอที่ซับซ้อนเกินจำเป็น',
      aside: (
        <NotePanel
          title="สิ่งที่จะได้หลังจบขั้นตอน"
          body="คุณจะได้ภาพรวมพอร์ตเริ่มต้น คำแนะนำว่าควรโฟกัสอะไรในเดือนนี้ และข้อความพร้อมใช้สำหรับให้ AI ช่วยวิเคราะห์ต่อ"
          items={['ตอบคำถามสั้น ๆ 5 เรื่อง', 'วางข้อมูลจากตารางที่มีอยู่', 'ตรวจสอบก่อนเริ่มใช้งาน']}
        />
      ),
      content: (
        <>
          <div className="rounded-[1.7rem] border border-[#d8e3dd] bg-[#f4f7f4] p-5">
            <p className="text-base leading-8 text-[#24454c]">
              ไม่มีศัพท์ยาก ไม่มีหน้าจอซื้อขาย เราเริ่มจากการทำความรู้จักเป้าหมายของคุณก่อน แล้วค่อยพาไปดูภาพรวมที่อ่านง่าย
            </p>
          </div>
          <StepActions
            onBack={() => setCurrentStep(0)}
            backLabel="กลับหน้าแรก"
            onNext={() => setCurrentStep(1)}
            secondaryAction={
              <Link
                to="/"
                className="rounded-full border border-[#c7d6cf] bg-white/78 px-5 py-3 text-center text-sm font-medium text-[#173940] transition hover:border-[#173940]"
              >
                กลับไปหน้าแรก
              </Link>
            }
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 1',
      title: 'ตอนนี้คุณอยากลงทุนไปเพื่ออะไรเป็นหลัก',
      description: 'เลือกได้มากกว่า 1 ข้อ หากคุณมีหลายเป้าหมายพร้อมกัน',
      aside: (
        <NotePanel
          title="สรุปตอนนี้"
          body="Aequitas จะใช้เป้าหมายเหล่านี้เป็นภาษากลางเวลาอธิบายแนวทาง ไม่ใช่เพื่อเร่งให้คุณต้องทำอะไรทันที"
          items={goalLabels.length ? goalLabels : ['ยังไม่ได้เลือกเป้าหมาย']}
        />
      ),
      content: (
        <>
          <ChoiceGrid>
            {goalOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                title={option.title}
                description={option.description}
                selected={state.goals.includes(option.id)}
                multiSelect
                onClick={() => toggleSelection('goals', option.id)}
              />
            ))}
          </ChoiceGrid>
          <StepActions
            onBack={() => setCurrentStep(0)}
            onNext={() => setCurrentStep(2)}
            nextDisabled={!state.goals.length}
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 2',
      title: 'แบบไหนที่ทำให้คุณยังสบายใจเวลาตลาดแกว่ง',
      description: 'ไม่มีคำตอบที่ถูกที่สุด เลือกแบบที่ตรงกับนิสัยจริงของคุณจะดีที่สุด',
      aside: (
        <NotePanel
          title="เหตุผลของขั้นตอนนี้"
          body="เมื่อเราเข้าใจจังหวะที่คุณรับได้ คำแนะนำภายหลังจะช่วยลดความเครียดและไม่ชวนให้ตัดสินใจเร็วเกินไป"
          items={[riskLabel || 'ยังไม่ได้เลือกความสบายใจ']}
        />
      ),
      content: (
        <>
          <ChoiceGrid>
            {riskOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                title={option.title}
                description={option.description}
                selected={state.riskLevel === option.id}
                badge="เลือก 1 ข้อ"
                onClick={() => updateField('riskLevel', option.id)}
              />
            ))}
          </ChoiceGrid>
          <StepActions
            onBack={() => setCurrentStep(1)}
            onNext={() => setCurrentStep(3)}
            nextDisabled={!state.riskLevel}
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 3',
      title: 'อยากแบ่งเงินลงทุนต่อเดือนไว้ประมาณเท่าไร',
      description: 'เริ่มจากจำนวนที่ทำได้ต่อเนื่องก่อนสำคัญที่สุด คุณปรับภายหลังได้เสมอ',
      aside: (
        <NotePanel
          title="งบที่เลือกไว้"
          body="Aequitas จะใช้จำนวนนี้เพื่อช่วยจัดภาพรวมให้เหมาะกับจังหวะรายเดือนของคุณ"
          items={[formatCurrency(state.monthlyDca)]}
        />
      ),
      content: (
        <>
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {dcaPresets.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => updateField('monthlyDca', amount)}
                className={`rounded-[1.5rem] border px-4 py-4 text-left transition ${
                  state.monthlyDca === amount
                    ? 'border-[#1f4b43] bg-[#f4f7f4]'
                    : 'border-[#d7e2dc] bg-[#f9fbf8] hover:border-[#98afa6]'
                }`}
              >
                <p className="text-sm text-[#60746d]">ตัวเลือกยอดนิยม</p>
                <p className="mt-2 text-xl font-semibold text-[#173940]">{formatCurrency(amount)}</p>
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-[1.7rem] border border-[#d8e3dd] bg-[#f8faf7] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="text-sm font-medium text-[#24454c]" htmlFor="monthly-dca">
                หรือกำหนดจำนวนเอง
              </label>
              <input
                id="monthly-dca"
                type="number"
                min="500"
                step="500"
                value={state.monthlyDca}
                onChange={(event) => updateField('monthlyDca', Number(event.target.value) || 0)}
                className="w-full rounded-full border border-[#c7d6cf] bg-white px-4 py-3 text-[#173940] outline-none sm:max-w-[16rem]"
              />
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={state.monthlyDca}
              onChange={(event) => updateField('monthlyDca', Number(event.target.value))}
              className="mt-5 w-full accent-[#173940]"
            />
          </div>
          <StepActions
            onBack={() => setCurrentStep(2)}
            onNext={() => setCurrentStep(4)}
            nextDisabled={state.monthlyDca <= 0}
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 4',
      title: 'ตอนนี้คุณมีสินทรัพย์แบบไหนอยู่บ้าง',
      description: 'เลือกเท่าที่มี เพื่อให้ภาพรวมเริ่มต้นใกล้กับของจริงมากขึ้น',
      aside: (
        <NotePanel
          title="ภาพรวมสิ่งที่ถืออยู่"
          body="ต่อไปเราจะใช้ข้อมูลนี้จับคู่กับข้อมูลจากตาราง เพื่อสร้างหน้าสรุปที่พร้อมใช้งาน"
          items={assetLabels.length ? assetLabels : ['ยังไม่ได้เลือกสินทรัพย์']}
        />
      ),
      content: (
        <>
          <ChoiceGrid>
            {assetTypeOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                title={option.title}
                description={option.description}
                selected={state.assetTypes.includes(option.id)}
                multiSelect
                onClick={() => toggleSelection('assetTypes', option.id)}
              />
            ))}
          </ChoiceGrid>
          <StepActions
            onBack={() => setCurrentStep(3)}
            onNext={() => setCurrentStep(5)}
            nextDisabled={!state.assetTypes.length}
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 5',
      title: 'อยากเริ่มนำเข้าข้อมูลแบบไหนดี',
      description: 'หากคุณมีตารางอยู่แล้ว แนะนำให้ใช้การวางข้อมูลเพื่อเริ่มได้เร็วที่สุด',
      aside: (
        <NotePanel
          title="วิธีที่เลือกไว้"
          body="ทั้งหมดนี้ยังเป็นการจัดข้อมูลภายในเครื่องของคุณก่อน เพื่อเตรียมพร้อมสำหรับการสรุปพอร์ต"
          items={[importMethodLabel]}
        />
      ),
      content: (
        <>
          <ChoiceGrid>
            {importMethodOptions.map((option) => (
              <ChoiceCard
                key={option.id}
                title={option.title}
                description={option.description}
                selected={state.importMethod === option.id}
                badge={option.id === 'manual' ? 'เริ่มแบบเบา ๆ' : 'แนะนำ'}
                onClick={() => updateField('importMethod', option.id)}
              />
            ))}
          </ChoiceGrid>
          <StepActions onBack={() => setCurrentStep(4)} onNext={() => setCurrentStep(6)} />
        </>
      ),
    },
    {
      eyebrow: 'Step 6',
      title: 'วางข้อมูลจาก Excel หรือ Google Sheet ได้เลย',
      description:
        'คัดลอกตารางที่มีอยู่แล้ววางลงในช่องด้านล่าง เช่น ชื่อสินทรัพย์ จำนวน มูลค่า หรือสิ่งที่คุณบันทึกไว้ตามปกติ',
      aside: (
        <NotePanel
          title="ตัวอย่างที่วางได้"
          body={`ชื่อสินทรัพย์    จำนวน    มูลค่า
กองทุนตลาดไทย    12    15,000
Gold Saver    4    8,500`}
        />
      ),
      content: (
        <>
          <textarea
            rows={10}
            value={state.importText}
            onChange={(event) => updateImportText(event.target.value)}
            placeholder="วางข้อมูลจาก Excel หรือ Google Sheet ตรงนี้"
            className="w-full rounded-[1.7rem] border border-[#d7e2dc] bg-[#f8faf7] p-5 text-sm leading-7 text-[#173940] outline-none transition focus:border-[#173940]"
          />
          <div className="mt-4 rounded-[1.5rem] border border-[#d8e3dd] bg-[#f4f7f4] px-4 py-4 text-sm leading-7 text-[#5b7069]">
            ตรวจพบข้อมูลประมาณ {state.importPreview.totalRows || 0} แถว เราจะพาคุณไปตรวจสอบก่อนนำเข้าอีกครั้ง
          </div>
          <StepActions
            onBack={() => setCurrentStep(5)}
            onNext={() => setCurrentStep(7)}
            nextDisabled={!state.importText.trim()}
          />
        </>
      ),
    },
    {
      eyebrow: 'Step 7',
      title: 'ตรวจสอบก่อนนำเข้า',
      description: 'ดูตัวอย่างข้อมูลที่ระบบอ่านได้ก่อน หากยังไม่ตรง คุณย้อนกลับไปแก้ข้อความที่วางไว้ได้',
      aside: (
        <NotePanel
          title="สถานะข้อมูล"
          body="เมื่อกดยืนยัน เราจะใช้ชุดข้อมูลนี้สร้างแดชบอร์ดเริ่มต้นให้คุณทันที"
          items={[
            `พบ ${state.importPreview.totalRows || 0} รายการ`,
            state.importPreview.columns.length
              ? `มี ${state.importPreview.columns.length} คอลัมน์`
              : 'ยังไม่พบคอลัมน์',
          ]}
        />
      ),
      content: (
        <>
          <div className="overflow-hidden rounded-[1.7rem] border border-[#d7e2dc] bg-[#fcfdfb]">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-[#eef3ef] text-[#51666e]">
                  <tr>
                    {state.importPreview.columns.map((column) => (
                      <th key={column} className="px-4 py-3 font-semibold">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((row) => (
                    <tr key={row.id} className="border-t border-[#e2ebe6]">
                      {state.importPreview.columns.map((column) => (
                        <td key={`${row.id}-${column}`} className="px-4 py-3 text-[#23444d]">
                          {row[column]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <StepActions
            onBack={() => setCurrentStep(6)}
            onNext={confirmImport}
            nextLabel="ยืนยันและดูแดชบอร์ด"
            nextDisabled={!state.importPreview.totalRows}
          />
        </>
      ),
    },
    {
      eyebrow: 'Dashboard',
      title: '',
      description: '',
      aside: null,
      content: dashboardView,
    },
  ]

  const activeStep = steps[state.currentStep]

  return (
    <section className="py-10 sm:py-14">
      <div className="space-y-6">
        <ProgressIndicator steps={onboardingSteps} currentStep={state.currentStep} />
        {state.currentStep === onboardingSteps.length - 1 ? (
          dashboardView
        ) : (
          <div
            key={state.currentStep}
            className="animate-[fade-in_0.35s_ease] transition-all duration-300"
          >
            <StepCard
              eyebrow={activeStep.eyebrow}
              title={activeStep.title}
              description={activeStep.description}
              aside={activeStep.aside}
            >
              {activeStep.content}
            </StepCard>
          </div>
        )}
      </div>
    </section>
  )
}

export default function BeginnerModePage() {
  return (
    <BeginnerOnboardingProvider>
      <BeginnerModeContent />
    </BeginnerOnboardingProvider>
  )
}
