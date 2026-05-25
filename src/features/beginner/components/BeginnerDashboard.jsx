import { useState } from 'react'
import { formatCurrency } from '../beginnerData.js'

function InfoTip({ term, description }) {
  return (
    <details className="surface-subcard px-4 py-3">
      <summary className="cursor-pointer text-sm font-semibold text-[var(--ae-text)]">{term}</summary>
      <p className="mt-3 text-sm leading-7 text-[var(--ae-text-soft)]">{description}</p>
    </details>
  )
}

function EmptyState({ title, detail, action }) {
  return (
    <div className="surface-dashed stack-3 p-5">
      <p className="text-sm font-semibold text-[var(--ae-text)]">{title}</p>
      <p className="text-sm leading-7 text-[var(--ae-text-soft)]">{detail}</p>
      {action ? <div>{action}</div> : null}
    </div>
  )
}

function DashboardCard({ title, subtitle, children, action }) {
  return (
    <section className="surface-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="stack-3">
          <p className="type-eyebrow">{title}</p>
          <p className="type-caption measure-reading">{subtitle}</p>
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function MetricTile({ label, value, tone = 'default' }) {
  const toneClass =
    tone === 'positive' ? 'num-positive' : tone === 'negative' ? 'num-negative' : 'num-neutral'

  return (
    <div className="data-chip">
      <p className="text-sm text-[var(--ae-text-soft)]">{label}</p>
      <p className={`num-value mt-2 ${toneClass}`}>{value}</p>
    </div>
  )
}

function ChecklistItem({ item }) {
  return (
    <div className="surface-muted flex items-start gap-4 px-4 py-4">
      <span
        className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
          item.done ? 'bg-[var(--ae-accent)] text-[#f6f3ec]' : 'bg-[var(--ae-accent-soft)] text-[var(--ae-text-soft)]'
        }`}
      >
        {item.done ? '✓' : '•'}
      </span>
      <div className="stack-2">
        <p className="text-sm font-semibold text-[var(--ae-text)]">{item.label}</p>
        <p className="text-sm leading-7 text-[var(--ae-text-soft)]">{item.detail}</p>
      </div>
    </div>
  )
}

function SnapshotCard({ snapshot }) {
  return (
    <div className="surface-subcard p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="stack-2">
          <p className="type-card-title">{snapshot.title}</p>
          <p className="type-helper">{new Date(snapshot.createdAt).toLocaleString('th-TH')}</p>
        </div>
        {snapshot.note ? <div className="soft-badge">{snapshot.note}</div> : null}
      </div>
      <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--ae-text-soft)] limit-text">
        {snapshot.content}
      </p>
    </div>
  )
}

export default function BeginnerDashboard({
  state,
  portfolio,
  portfolioSummary,
  goalLabels,
  riskLabel,
  promptText,
  onCopyPrompt,
  onRestartOnboarding,
  onSaveSnapshot,
  onExportBackup,
  onImportBackupFile,
  onResetPortfolio,
  backupActionMessage,
  aiSnapshotDraft,
  onAiSnapshotDraftChange,
  aiSnapshotMessage,
  checklist,
  onLoadSample,
  journalDraft,
  onJournalDraftChange,
  onSaveJournal,
  journalMessage,
  feedbackDraft,
  onFeedbackDraftChange,
  onSendFeedback,
  feedbackMessage,
}) {
  const [promptExpanded, setPromptExpanded] = useState(false)
  const importedRows = portfolioSummary.holdingCount || state.importPreview.totalRows || 0
  const gainPositive = portfolioSummary.totalGainLoss >= 0
  const underweightCategories = portfolioSummary.monthlyDcaSuggestions.length
    ? portfolioSummary.monthlyDcaSuggestions
    : portfolioSummary.targetVsCurrent
  const holdingsPreview = portfolio.holdings.slice(0, 5)
  const latestSnapshot = portfolio.aiSnapshots[0] || null
  const latestFeedback = portfolio.betaFeedback?.[0] || null
  const promptPreview = promptText.split('\n').slice(0, 8).join('\n')

  return (
    <div className="stack-6">
      <section className="surface-card-soft p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="stack-4">
            <p className="type-eyebrow">ภาพรวมพอร์ตเริ่มต้น</p>
            <h2 className="type-hero measure-reading-tight">
              พื้นที่อ่านพอร์ตแบบสงบ ชัด และอิงจากข้อมูลจริงในเครื่องของคุณ
            </h2>
            <p className="type-body measure-reading">
              Dashboard นี้อ่านจาก Portfolio Core ที่เก็บไว้ในเครื่องของคุณโดยตรง เพื่อช่วยให้เห็นภาพรวม เป้าหมาย
              และสิ่งที่ควรทำต่อในเดือนนี้ โดยไม่ต้องพึ่งระบบภายนอก
            </p>
          </div>
          <button type="button" onClick={onRestartOnboarding} className="btn-base btn-secondary">
            กลับไปดู onboarding อีกครั้ง
          </button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <DashboardCard
          title="สรุปพอร์ตจริงในเครื่องของคุณ"
          subtitle="ข้อมูลส่วนนี้คำนวณจากรายการถือครองจริงที่คุณยืนยันนำเข้าแล้ว"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricTile label="มูลค่าพอร์ตรวม" value={formatCurrency(portfolioSummary.totalMarketValue)} />
            <MetricTile label="ต้นทุนรวม" value={formatCurrency(portfolioSummary.totalCostBasis)} />
            <MetricTile
              label="กำไร / ขาดทุนรวม"
              value={formatCurrency(portfolioSummary.totalGainLoss)}
              tone={gainPositive ? 'positive' : 'negative'}
            />
            <MetricTile label="จำนวนรายการที่ถืออยู่" value={`${importedRows} รายการ`} />
          </div>
          <div className="mt-4 surface-subcard p-4">
            <p className="text-sm text-[var(--ae-text-soft)]">เป้าหมายและจังหวะที่เลือกไว้</p>
            <p className="mt-2 text-base font-medium text-[var(--ae-text)]">
              {goalLabels.join(', ') || 'ยังไม่ได้ระบุ'} {riskLabel ? `• ${riskLabel}` : ''}
            </p>
          </div>
        </DashboardCard>

        <DashboardCard
          title="เดือนนี้ควรทำอะไร"
          subtitle="แปลเป้าหมายสัดส่วนให้เป็นจังหวะ DCA ที่อ่านง่ายและไม่กดดัน"
        >
          <div className="stack-3">
            {underweightCategories.slice(0, 3).map((item, index) => (
              <div key={item.categoryId} className="surface-muted flex items-start gap-4 px-4 py-4">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ae-accent)] text-sm font-semibold text-[#f6f3ec]">
                  {index + 1}
                </span>
                <div className="stack-2">
                  <p className="text-sm font-semibold text-[var(--ae-text)]">{item.title}</p>
                  <p className="text-sm leading-7 text-[var(--ae-text-soft)]">
                    ตอนนี้อยู่ที่ {item.currentPercent?.toFixed(0) || 0}% จากเป้าหมาย {item.targetPercent?.toFixed(0) || 0}%
                    {item.suggestedAmount
                      ? ` • เดือนนี้ลองเติมประมาณ ${formatCurrency(item.suggestedAmount)}`
                      : ' • เริ่มจากทบทวนว่าหมวดนี้ยังตรงกับแผนเดิมของคุณอยู่หรือไม่'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {portfolioSummary.byCategory.slice(0, 3).map((card) => (
          <DashboardCard
            key={card.id}
            title={card.title}
            subtitle="สัดส่วนปัจจุบันที่อ่านจาก holdings จริง"
          >
            <p className="num-display num-neutral">
              {card.weight.toFixed(0)}%
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--ae-text-soft)]">
              มูลค่าในหมวดนี้ประมาณ {formatCurrency(card.value)}
            </p>
          </DashboardCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <DashboardCard
          title="Checklist เริ่มต้น"
          subtitle="ใช้เป็นแผนที่สั้น ๆ ว่าตอนนี้ทำอะไรไปแล้ว และอะไรควรทำต่อ"
        >
          <div className="stack-3">
            {checklist.map((item) => (
              <ChecklistItem key={item.label} item={item} />
            ))}
          </div>
        </DashboardCard>

        <DashboardCard
          title="คำอธิบายแบบมือใหม่"
          subtitle="ถ้าเจอคำไหนแล้วยังไม่แน่ใจ ลองเปิดดูคำอธิบายสั้น ๆ ได้ตรงนี้"
        >
          <div className="grid gap-3">
            <InfoTip
              term="allocation คืออะไร"
              description="คือการดูว่าส่วนต่าง ๆ ในพอร์ตของคุณกินพื้นที่กี่เปอร์เซ็นต์ เพื่อช่วยให้เห็นว่าตอนนี้พอร์ตหนักไปทางไหนบ้าง"
            />
            <InfoTip
              term="DCA คืออะไร"
              description="คือการค่อย ๆ ลงทุนเป็นจังหวะสม่ำเสมอ เช่น ทุกเดือน เพื่อให้คุณวางแผนได้ง่ายขึ้นและไม่ต้องกังวลกับการเลือกจังหวะครั้งเดียว"
            />
            <InfoTip
              term="rebalance คืออะไร"
              description="คือการค่อย ๆ ปรับสัดส่วนพอร์ตให้กลับมาใกล้เป้าหมายเดิม เมื่อบางส่วนโตเร็วหรือเล็กลงมากเกินไป"
            />
            <InfoTip
              term="AI snapshot คืออะไร"
              description="คือการเก็บสรุปที่คุณได้จาก AI ไว้ใน Aequitas เพื่อย้อนกลับมาทบทวนภายหลังได้ง่าย"
            />
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard
          title="ลองดูตัวอย่างพอร์ต"
          subtitle="ถ้ายังไม่มีข้อมูลจริง ลองเปิดตัวอย่างเพื่อสำรวจหน้าตา dashboard ก่อน แล้วค่อยกลับมาที่พอร์ตว่างได้"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onLoadSample} className="btn-base btn-primary">
              ลองดูตัวอย่างพอร์ต
            </button>
            <button type="button" onClick={onResetPortfolio} className="btn-base btn-secondary">
              กลับไปพอร์ตว่าง
            </button>
          </div>
        </DashboardCard>

        <DashboardCard
          title="Backup และรีเซ็ตข้อมูล"
          subtitle="ส่วนนี้ใช้สำหรับส่งออกสำรองข้อมูล นำกลับเข้ามา หรือรีเซ็ตข้อมูลในเครื่องแบบยืนยันเอง"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={onExportBackup} className="btn-base btn-secondary">
              ส่งออก Local Backup
            </button>
            <label className="btn-base btn-secondary cursor-pointer">
              นำเข้า Local Backup
              <input type="file" accept="application/json" className="hidden" onChange={onImportBackupFile} />
            </label>
            <button type="button" onClick={onResetPortfolio} className="btn-base btn-destructive">
              รีเซ็ตข้อมูลในเครื่อง
            </button>
          </div>
          {backupActionMessage ? <p className="mt-4 type-helper">{backupActionMessage}</p> : null}
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="คัดลอก Prompt ให้ AI วิเคราะห์"
          subtitle="อ่านคร่าว ๆ ก่อนคัดลอกได้ และค่อยขยายดูข้อความเต็มเมื่ออยากตรวจละเอียด"
          action={
            <button
              type="button"
              onClick={() => setPromptExpanded((current) => !current)}
              className="btn-base btn-ghost px-0 py-0 text-sm"
            >
              {promptExpanded ? 'ย่อข้อความ' : 'ดูข้อความเต็ม'}
            </button>
          }
        >
          <div className="surface-muted stack-3 p-4">
            <div className="stack-2">
              <p className="type-label">3 ขั้นตอนสั้น ๆ</p>
              <div className="grid gap-2">
                <div className="surface-subcard px-4 py-3 text-sm leading-7 text-[var(--ae-text-soft)]">1. คัดลอก Prompt</div>
                <div className="surface-subcard px-4 py-3 text-sm leading-7 text-[var(--ae-text-soft)]">2. วางใน ChatGPT / Gemini</div>
                <div className="surface-subcard px-4 py-3 text-sm leading-7 text-[var(--ae-text-soft)]">3. นำสรุปกลับมาบันทึกใน Aequitas</div>
              </div>
            </div>
            <div className="surface-subcard p-4">
              <p className="type-label">ตัวอย่าง Prompt</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--ae-text-soft)] limit-text">
                {promptExpanded ? promptText : promptPreview}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => onCopyPrompt(promptText, true)} className="btn-base btn-primary">
              คัดลอก Prompt
            </button>
          </div>
          <p className="mt-4 type-helper">
            AI เป็นผู้ช่วยวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน และผู้ใช้ต้องตัดสินใจเอง
          </p>
        </DashboardCard>

        <DashboardCard
          title="ภาพรวมก่อนส่งให้ AI"
          subtitle="ดูภาพรวมสั้น ๆ ว่าพอร์ตตอนนี้เล่าเรื่องอะไร เพื่อช่วยตรวจว่าข้อมูลพร้อมก่อนคัดลอก Prompt"
        >
          <div className="stack-3">
            <div className="surface-subcard px-4 py-4">
              <p className="type-label">สัดส่วนตามหมวด</p>
              <div className="mt-3 stack-2">
                {portfolioSummary.byCategory.slice(0, 4).map((item) => (
                  <p key={item.id} className="text-sm leading-7 text-[var(--ae-text-soft)]">
                    {item.title} • {item.weight.toFixed(0)}%
                  </p>
                ))}
              </div>
            </div>
            <div className="surface-subcard px-4 py-4">
              <p className="type-label">เป้าหมายเทียบกับพอร์ตตอนนี้</p>
              <div className="mt-3 stack-2">
                {portfolioSummary.targetVsCurrent.slice(0, 4).map((item) => (
                  <p key={item.categoryId} className="text-sm leading-7 text-[var(--ae-text-soft)]">
                    {item.title} • ตอนนี้ {item.currentPercent?.toFixed(0) || 0}% / เป้าหมาย {item.targetPercent?.toFixed(0) || 0}%
                  </p>
                ))}
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="นำสรุปจาก AI กลับมาบันทึก"
          subtitle="วางคำตอบที่ได้จาก ChatGPT หรือ Gemini เพื่อเก็บเป็น AI Snapshot ในเครื่องของคุณ"
        >
          <div className="stack-4">
            <input
              value={aiSnapshotDraft.title}
              onChange={(event) => onAiSnapshotDraftChange('title', event.target.value)}
              placeholder="ตั้งชื่อสรุป เช่น สรุปพอร์ตเดือนนี้"
              className="field-input"
            />
            <input
              value={aiSnapshotDraft.note}
              onChange={(event) => onAiSnapshotDraftChange('note', event.target.value)}
              placeholder="หมายเหตุสั้น ๆ เช่น อยากโฟกัสเรื่อง DCA"
              className="field-input"
            />
            <textarea
              rows={9}
              value={aiSnapshotDraft.content}
              onChange={(event) => onAiSnapshotDraftChange('content', event.target.value)}
              placeholder="วางสรุปจาก AI ที่นี่"
              className="field-textarea"
            />
          </div>
          <button type="button" onClick={onSaveSnapshot} className="btn-base btn-primary mt-4">
            บันทึกเป็น AI Snapshot
          </button>
          {aiSnapshotMessage ? <p className="mt-3 type-helper">{aiSnapshotMessage}</p> : null}
        </DashboardCard>

        <DashboardCard
          title="AI Snapshot ล่าสุด"
          subtitle="สรุปล่าสุดที่คุณบันทึกกลับเข้ามาใน Aequitas เพื่อใช้ทบทวนภายหลัง"
        >
          {latestSnapshot ? (
            <div className="stack-4">
              <SnapshotCard snapshot={latestSnapshot} />
              <p className="type-helper">
                AI เป็นผู้ช่วยวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน และผู้ใช้ต้องตัดสินใจเอง
              </p>
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มี AI Snapshot"
              detail="ลองคัดลอก Prompt ไปให้ AI ช่วยสรุป แล้วนำคำตอบกลับมาบันทึกไว้ตรงนี้"
            />
          )}
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="Journal preview"
          subtitle="พื้นที่สั้น ๆ สำหรับย้ำเหตุผลและสิ่งที่อยากจำไว้ เพื่อให้การทบทวนพอร์ตเบาลง"
        >
          {portfolio.journalEntries.length ? (
            <div className="stack-3">
              {portfolio.journalEntries.map((item) => (
                <div key={item.id} className="surface-muted p-5">
                  <p className="text-sm text-[var(--ae-text-soft)]">{item.title}</p>
                  <p className="mt-3 text-base leading-8 text-[var(--ae-text)] limit-text">{item.detail}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มีบันทึกแรก"
              detail="ลองเขียนสั้น ๆ เกี่ยวกับเป้าหมายหรือความกังวลของคุณ เพื่อให้ทบทวนพอร์ตด้วยใจที่นิ่งขึ้น"
            />
          )}
        </DashboardCard>

        <DashboardCard
          title="เขียน journal แรก"
          subtitle="เขียนสั้น ๆ ว่าวันนี้คุณอยากจำอะไรไว้เกี่ยวกับพอร์ตหรือแผนการลงทุน"
        >
          <input
            value={journalDraft.title}
            onChange={(event) => onJournalDraftChange('title', event.target.value)}
            placeholder="ชื่อบันทึก เช่น สิ่งที่อยากยึดไว้"
            className="field-input"
          />
          <textarea
            value={journalDraft.detail}
            onChange={(event) => onJournalDraftChange('detail', event.target.value)}
            rows={7}
            placeholder="เขียนความคิดสั้น ๆ ของคุณตรงนี้"
            className="field-textarea mt-4"
          />
          <button type="button" onClick={onSaveJournal} className="btn-base btn-primary mt-4">
            บันทึก journal
          </button>
          {journalMessage ? <p className="mt-3 type-helper">{journalMessage}</p> : null}
        </DashboardCard>
      </div>

      <DashboardCard
        title="ประวัติ AI Snapshot"
        subtitle="รวมสรุปจาก AI ที่คุณเคยบันทึกไว้ เพื่อย้อนกลับมาทบทวนได้ง่าย"
      >
        {portfolio.aiSnapshots.length ? (
          <div className="stack-4">
            {portfolio.aiSnapshots.map((snapshot) => (
              <SnapshotCard key={snapshot.id} snapshot={snapshot} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="ยังไม่มีประวัติ AI Snapshot"
            detail="เมื่อคุณบันทึกสรุปจาก AI แล้ว รายการย้อนหลังจะมาแสดงตรงนี้"
          />
        )}
      </DashboardCard>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="ส่ง Feedback"
          subtitle="ช่วยบอกทีมว่าอะไรเวิร์ก หรืออะไรยังทำให้สับสน เพื่อให้ Beginner Mode ดีขึ้นในช่วง beta"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onFeedbackDraftChange('type', 'general')}
              className={`btn-base ${feedbackDraft.type === 'general' ? 'btn-primary' : 'btn-secondary'}`}
            >
              ส่ง Feedback
            </button>
            <button
              type="button"
              onClick={() => onFeedbackDraftChange('type', 'confused')}
              className={`btn-base ${feedbackDraft.type === 'confused' ? 'btn-primary' : 'btn-secondary'}`}
            >
              จุดที่งง / อยากให้ปรับ
            </button>
          </div>
          <textarea
            value={feedbackDraft.message}
            onChange={(event) => onFeedbackDraftChange('message', event.target.value)}
            rows={6}
            placeholder="บอกทีมสั้น ๆ ว่าคุณชอบตรงไหน หรือยังติดอะไรอยู่"
            className="field-textarea mt-4"
          />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onSendFeedback} className="btn-base btn-primary">
              บันทึก Feedback ในเครื่อง
            </button>
            <a
              href="mailto:beta@aequitas.local?subject=Aequitas%20Beginner%20Mode%20Feedback"
              className="btn-base btn-secondary"
            >
              เปิดอีเมลส่ง Feedback
            </a>
          </div>
          {feedbackMessage ? <p className="mt-3 type-helper">{feedbackMessage}</p> : null}
        </DashboardCard>

        <DashboardCard
          title="Feedback ล่าสุด"
          subtitle="เก็บไว้ในเครื่องก่อน เพื่อช่วยทบทวนว่าอะไรที่คุณอยากให้ทีมปรับ"
        >
          {latestFeedback ? (
            <div className="surface-muted p-5">
              <p className="type-card-title">
                {latestFeedback.type === 'confused' ? 'จุดที่งง / อยากให้ปรับ' : 'Feedback ทั่วไป'}
              </p>
              <p className="mt-2 type-helper">{new Date(latestFeedback.createdAt).toLocaleString('th-TH')}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--ae-text-soft)] limit-text">{latestFeedback.message}</p>
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มี Feedback"
              detail="ถ้ามีจุดไหนยังงงหรืออยากให้ปรับ ลองบันทึกไว้ให้ทีมดูได้เลย"
            />
          )}
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="รายการถือครองล่าสุด"
          subtitle="ตัวอย่างรายการจาก holdings จริงที่ถูกเก็บไว้ใน Portfolio Core"
        >
          {holdingsPreview.length ? (
            <div className="stack-3">
              {holdingsPreview.map((holding) => (
                <div key={holding.id} className="surface-subcard flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="stack-2">
                    <p className="text-base font-semibold text-[var(--ae-text)]">{holding.name}</p>
                    <p className="text-sm text-[var(--ae-text-soft)]">
                      {holding.currency} • {holding.quantity} หน่วย
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-[var(--ae-text-soft)]">มูลค่า</p>
                    <p className="num-value num-neutral mt-1">
                      {formatCurrency(holding.marketValue)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มีพอร์ต"
              detail="เริ่มจากนำเข้าข้อมูลจริง หรือกดปุ่ม “ลองดูตัวอย่างพอร์ต” เพื่อสำรวจหน้าจอก่อนได้"
              action={
                <button type="button" onClick={onLoadSample} className="btn-base btn-primary">
                  ลองดูตัวอย่างพอร์ต
                </button>
              }
            />
          )}
        </DashboardCard>

        <DashboardCard
          title="Watchlist preview"
          subtitle="รายการที่คุณอยากกลับมาทบทวนภายหลังจะอยู่ตรงนี้"
        >
          {portfolio.watchlistItems.length ? (
            <div className="stack-3">
              {portfolio.watchlistItems.slice(0, 5).map((item) => (
                <div key={item.id} className="surface-subcard px-4 py-4">
                  <p className="text-sm font-semibold text-[var(--ae-text)]">{item.name}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ae-text-soft)] limit-text">
                    {item.note || 'บันทึกไว้เพื่อกลับมาทบทวนในจังหวะที่เหมาะ'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มี watchlist"
              detail="เมื่อคุณเริ่มดูสินทรัพย์ที่สนใจ Watchlist จะช่วยให้กลับมาทบทวนได้ง่ายขึ้น"
            />
          )}
        </DashboardCard>
      </div>
    </div>
  )
}
