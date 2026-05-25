import { formatCurrency } from '../beginnerData.js'

function InfoTip({ term, description }) {
  return (
    <details className="rounded-[1.2rem] border border-[#d8e3dd] bg-white/78 px-4 py-3">
      <summary className="cursor-pointer text-sm font-semibold text-[#173940]">{term}</summary>
      <p className="mt-3 text-sm leading-7 text-[#5e726b]">{description}</p>
    </details>
  )
}

function EmptyState({ title, detail, action }) {
  return (
    <div className="rounded-[1.4rem] border border-dashed border-[#c7d6cf] bg-[#f7faf7] p-5 text-sm leading-7 text-[#5e726b]">
      <p className="font-semibold text-[#173940]">{title}</p>
      <p className="mt-2">{detail}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

function DashboardCard({ title, subtitle, children, className = '' }) {
  return (
    <section
      className={`rounded-[2rem] border border-white/70 bg-white/82 p-6 shadow-[0_20px_60px_rgba(18,37,41,0.08)] backdrop-blur ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#7a8e86]">{title}</p>
      <p className="mt-3 text-sm leading-7 text-[#5e726b]">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </section>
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
  const importedRows = portfolioSummary.holdingCount || state.importPreview.totalRows || 0
  const gainPositive = portfolioSummary.totalGainLoss >= 0
  const underweightCategories = portfolioSummary.monthlyDcaSuggestions.length
    ? portfolioSummary.monthlyDcaSuggestions
    : portfolioSummary.targetVsCurrent
  const holdingsPreview = portfolio.holdings.slice(0, 5)
  const latestSnapshot = portfolio.aiSnapshots[0] || null
  const latestFeedback = portfolio.betaFeedback?.[0] || null

  return (
    <div className="space-y-6">
      <section className="rounded-[2.4rem] border border-white/75 bg-[linear-gradient(135deg,rgba(255,255,255,0.86),rgba(239,244,240,0.92))] p-7 shadow-[0_24px_70px_rgba(18,37,41,0.08)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#7a8e86]">
              ภาพรวมพอร์ตเริ่มต้น
            </p>
            <h2 className="mt-4 font-serif-display text-4xl leading-tight tracking-[-0.04em] text-[#173940] sm:text-5xl">
              เริ่มจัดพอร์ตแบบที่เข้าใจง่ายและอิงจากข้อมูลจริง
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[#586d74]">
              Dashboard นี้อ่านจาก Portfolio Core ที่เก็บอยู่ในเครื่องของคุณโดยตรง และพร้อมต่อยอดไปยังคำแนะนำรายเดือนโดยไม่ต้องพึ่งระบบภายนอก
            </p>
          </div>
          <button
            type="button"
            onClick={onRestartOnboarding}
            className="min-h-12 rounded-full border border-[#c7d6cf] bg-white/80 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
          >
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
            <div className="rounded-[1.5rem] bg-[#f4f7f4] p-4">
              <p className="text-sm text-[#60746d]">มูลค่าพอร์ตรวม</p>
              <p className="mt-2 text-lg font-semibold text-[#173940]">
                {formatCurrency(portfolioSummary.totalMarketValue)}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f4f7f4] p-4">
              <p className="text-sm text-[#60746d]">ต้นทุนรวม</p>
              <p className="mt-2 text-lg font-semibold text-[#173940]">
                {formatCurrency(portfolioSummary.totalCostBasis)}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f4f7f4] p-4">
              <p className="text-sm text-[#60746d]">กำไร / ขาดทุนรวม</p>
              <p className={`mt-2 text-lg font-semibold ${gainPositive ? 'text-[#214c43]' : 'text-[#9a5647]'}`}>
                {formatCurrency(portfolioSummary.totalGainLoss)}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f4f7f4] p-4">
              <p className="text-sm text-[#60746d]">จำนวนรายการที่ถืออยู่</p>
              <p className="mt-2 text-lg font-semibold text-[#173940]">{importedRows} รายการ</p>
            </div>
          </div>
          <div className="mt-4 rounded-[1.5rem] border border-[#d8e3dd] bg-white/70 p-4">
            <p className="text-sm text-[#60746d]">เป้าหมายและจังหวะที่เลือกไว้</p>
            <p className="mt-2 text-base font-medium text-[#173940]">
              {goalLabels.join(', ') || 'ยังไม่ได้ระบุ'} {riskLabel ? `• ${riskLabel}` : ''}
            </p>
          </div>
        </DashboardCard>

        <DashboardCard
          title="เดือนนี้ควรทำอะไร"
          subtitle="ดูจากเป้าหมายสัดส่วนที่ตั้งไว้ แล้วช่วยแปลเป็นจังหวะ DCA ที่อ่านง่าย"
        >
          <div className="space-y-3">
            {underweightCategories.slice(0, 3).map((item, index) => (
              <div
                key={item.categoryId}
                className="flex items-start gap-4 rounded-[1.4rem] bg-[#f4f7f4] px-4 py-4"
              >
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#173940] text-sm font-semibold text-[#edf3ef]">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#173940]">{item.title}</p>
                  <p className="mt-1 text-sm leading-7 text-[#23444d]">
                    ตอนนี้อยู่ที่ {item.currentPercent?.toFixed(0) || 0}% จากเป้าหมาย {item.targetPercent?.toFixed(0) || 0}%
                    {item.suggestedAmount
                      ? ` • เดือนนี้ลองเติมประมาณ ${formatCurrency(item.suggestedAmount)}`
                      : ' • เริ่มจากทบทวนว่าหมวดนี้ยังตรงกับแผนหรือไม่'}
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
            subtitle="สัดส่วนปัจจุบันที่อ่านจาก Holdings จริง"
            className="bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(246,248,245,0.86))]"
          >
            <p className="font-serif-display text-5xl text-[#173940]">{card.weight.toFixed(0)}%</p>
            <p className="mt-3 text-sm leading-7 text-[#5e726b]">
              มูลค่าในหมวดนี้ประมาณ {formatCurrency(card.value)}
            </p>
          </DashboardCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <DashboardCard
          title="Checklist เริ่มต้น"
          subtitle="ใช้เป็นหมุดนำทางสำหรับผู้ใช้ใหม่ ว่าควรทำอะไรต่อแบบไม่ต้องเดา"
        >
          <div className="space-y-3">
            {checklist.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-[1.4rem] bg-[#f4f7f4] px-4 py-4"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    item.done ? 'bg-[#173940] text-[#edf3ef]' : 'bg-[#d7e3dd] text-[#60746d]'
                  }`}
                >
                  {item.done ? '✓' : '•'}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#173940]">{item.label}</p>
                  <p className="mt-1 text-sm text-[#5e726b]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard
          title="คำอธิบายแบบมือใหม่"
          subtitle="ถ้าสะดุดกับคำไหน ลองเปิดดูคำอธิบายสั้น ๆ ได้ตรงนี้"
        >
          <div className="grid gap-3">
            <InfoTip
              term="allocation คืออะไร"
              description="คือการดูว่าส่วนต่าง ๆ ในพอร์ตของคุณกินพื้นที่กี่เปอร์เซ็นต์ เพื่อให้รู้ว่าตอนนี้พอร์ตหนักไปทางไหนบ้าง"
            />
            <InfoTip
              term="DCA คืออะไร"
              description="คือการค่อย ๆ ลงทุนเป็นจังหวะสม่ำเสมอ เช่น ทุกเดือน เพื่อช่วยให้ไม่ต้องกังวลกับการเลือกจังหวะครั้งเดียว"
            />
            <InfoTip
              term="rebalance คืออะไร"
              description="คือการค่อย ๆ ปรับสัดส่วนพอร์ตให้กลับมาใกล้เป้าหมายเดิม เมื่อบางส่วนโตเร็วหรือเล็กลงมากเกินไป"
            />
            <InfoTip
              term="AI snapshot คืออะไร"
              description="คือการเก็บสรุปที่คุณได้จาก AI เอาไว้ใน Aequitas เพื่อย้อนกลับมาทบทวนภายหลังได้ง่าย"
            />
          </div>
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <DashboardCard
          title="ลองดูตัวอย่างพอร์ต"
          subtitle="ถ้ายังไม่มีข้อมูลจริง ลองเปิดตัวอย่างเพื่อดูหน้าตาแดชบอร์ดก่อน แล้วค่อยกลับมาที่พอร์ตว่างได้"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onLoadSample}
              className="min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
            >
              ลองดูตัวอย่างพอร์ต
            </button>
            <button
              type="button"
              onClick={onResetPortfolio}
              className="min-h-12 rounded-full border border-[#c7d6cf] bg-white/80 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
            >
              กลับไปพอร์ตว่าง
            </button>
          </div>
        </DashboardCard>

        <DashboardCard
          title="Backup และรีเซ็ตข้อมูล"
          subtitle="ส่งออกข้อมูลสำรอง นำกลับเข้ามา หรือรีเซ็ตข้อมูลในเครื่องได้จากส่วนนี้"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={onExportBackup}
              className="min-h-12 rounded-full border border-[#c7d6cf] bg-white/80 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
            >
              ส่งออก Local Backup
            </button>
            <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-[#c7d6cf] bg-white/80 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]">
              นำเข้า Local Backup
              <input type="file" accept="application/json" className="hidden" onChange={onImportBackupFile} />
            </label>
            <button
              type="button"
              onClick={onResetPortfolio}
              className="min-h-12 rounded-full border border-[#d8c8c3] bg-[#fff8f6] px-5 py-3 text-sm font-medium text-[#8b4f42] transition hover:border-[#8b4f42]"
            >
              รีเซ็ตข้อมูลในเครื่อง
            </button>
          </div>
          {backupActionMessage ? (
            <p className="mt-4 text-sm leading-7 text-[#5e726b]">{backupActionMessage}</p>
          ) : null}
        </DashboardCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="คัดลอก Prompt ให้ AI วิเคราะห์"
          subtitle="ใช้ข้อความนี้ต่อกับ ChatGPT หรือ Gemini เพื่อขอสรุปพอร์ตจากข้อมูลจริงในเครื่องของคุณ"
        >
          <div className="mb-4 grid gap-3 rounded-[1.5rem] bg-[#f4f7f4] p-4">
            <div className="rounded-[1.1rem] bg-white/80 px-4 py-3 text-sm text-[#23444d]">
              1. คัดลอก Prompt
            </div>
            <div className="rounded-[1.1rem] bg-white/80 px-4 py-3 text-sm text-[#23444d]">
              2. วางใน ChatGPT / Gemini
            </div>
            <div className="rounded-[1.1rem] bg-white/80 px-4 py-3 text-sm text-[#23444d]">
              3. นำสรุปกลับมาบันทึกใน Aequitas
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-[#d7e2dc] bg-[#f8faf7] p-4">
            <p className="whitespace-pre-line text-sm leading-7 text-[#23444d]">{promptText}</p>
          </div>
          <button
            type="button"
            onClick={() => onCopyPrompt(promptText, true)}
            className="mt-4 min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
          >
            คัดลอก Prompt
          </button>
          <p className="mt-4 text-sm leading-7 text-[#5e726b]">
            AI เป็นผู้ช่วยวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน และผู้ใช้ต้องตัดสินใจเอง
          </p>
        </DashboardCard>

        <DashboardCard
          title="Watchlist เบื้องต้น"
          subtitle="รายการเฝ้าดูเหล่านี้อ่านจาก watchlist ใน Portfolio Core ของคุณ"
        >
          {portfolio.watchlistItems.length ? (
            <div className="space-y-3">
              {portfolio.watchlistItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[1.4rem] border border-[#d8e3dd] bg-white/70 px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-base font-semibold text-[#173940]">{item.name}</p>
                    <span className="rounded-full bg-[#eef3ef] px-3 py-1 text-xs text-[#5d716a]">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[#5e726b]">{item.note}</p>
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

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="นำสรุปจาก AI กลับมาบันทึก"
          subtitle="วางข้อความสรุปที่ได้จาก ChatGPT หรือ Gemini เพื่อเก็บเป็น AI Snapshot ในเครื่องของคุณ"
        >
          <div className="grid gap-4">
            <input
              value={aiSnapshotDraft.title}
              onChange={(event) => onAiSnapshotDraftChange('title', event.target.value)}
              placeholder="ตั้งชื่อสรุป เช่น สรุปพอร์ตเดือนนี้"
              className="rounded-full border border-[#d7e2dc] bg-white/80 px-4 py-3 text-sm text-[#173940] outline-none"
            />
            <input
              value={aiSnapshotDraft.note}
              onChange={(event) => onAiSnapshotDraftChange('note', event.target.value)}
              placeholder="หมายเหตุสั้น ๆ เช่น อยากโฟกัสเรื่อง DCA"
              className="rounded-full border border-[#d7e2dc] bg-white/80 px-4 py-3 text-sm text-[#173940] outline-none"
            />
            <textarea
              rows={10}
              value={aiSnapshotDraft.content}
              onChange={(event) => onAiSnapshotDraftChange('content', event.target.value)}
              placeholder="วางสรุปจาก AI ที่นี่"
              className="rounded-[1.5rem] border border-[#d7e2dc] bg-white/80 p-4 text-sm leading-7 text-[#173940] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onSaveSnapshot}
            className="mt-4 min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
          >
            บันทึกเป็น AI Snapshot
          </button>
          {aiSnapshotMessage ? (
            <p className="mt-3 text-sm text-[#5e726b]">{aiSnapshotMessage}</p>
          ) : null}
        </DashboardCard>

        <DashboardCard
          title="AI Snapshot ล่าสุด"
          subtitle="สรุปล่าสุดที่คุณบันทึกกลับเข้ามาใน Aequitas เพื่อใช้ทบทวนภายหลัง"
        >
          {latestSnapshot ? (
            <div className="space-y-4">
              <div className="rounded-[1.4rem] bg-[#f4f7f4] p-4">
                <p className="text-lg font-semibold text-[#173940]">{latestSnapshot.title}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#7a8e86]">
                  {new Date(latestSnapshot.createdAt).toLocaleString('th-TH')}
                </p>
                {latestSnapshot.note ? (
                  <p className="mt-3 text-sm leading-7 text-[#5e726b]">{latestSnapshot.note}</p>
                ) : null}
              </div>
              <div className="rounded-[1.5rem] border border-[#d7e2dc] bg-white/80 p-4">
                <p className="whitespace-pre-line text-sm leading-7 text-[#23444d]">
                  {latestSnapshot.content}
                </p>
              </div>
              <p className="text-sm leading-7 text-[#5e726b]">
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
          subtitle="พื้นที่สั้น ๆ สำหรับย้ำเหตุผลและจังหวะที่อยากยึดไว้ เพื่อช่วยให้ใจนิ่งขึ้น"
        >
          {portfolio.journalEntries.length ? (
            <div className="grid gap-4">
              {portfolio.journalEntries.map((item) => (
                <div key={item.id} className="rounded-[1.5rem] bg-[#f4f7f4] p-5">
                  <p className="text-sm text-[#60746d]">{item.title}</p>
                  <p className="mt-3 text-base leading-8 text-[#173940]">{item.detail}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มีบันทึกแรก"
              detail="บันทึกสั้น ๆ เกี่ยวกับเป้าหมายหรือความกังวลของคุณ จะช่วยให้ทบทวนพอร์ตด้วยใจที่นิ่งขึ้น"
            />
          )}
        </DashboardCard>

        <DashboardCard
          title="เขียน journal แรก"
          subtitle="ลองเขียนบันทึกสั้น ๆ ว่าวันนี้คุณอยากจำอะไรไว้เกี่ยวกับพอร์ตหรือแผนการลงทุน"
        >
          <input
            value={journalDraft.title}
            onChange={(event) => onJournalDraftChange('title', event.target.value)}
            placeholder="ชื่อบันทึก เช่น สิ่งที่อยากยึดไว้"
            className="w-full rounded-full border border-[#d7e2dc] bg-white/80 px-4 py-3 text-sm text-[#173940] outline-none"
          />
          <textarea
            value={journalDraft.detail}
            onChange={(event) => onJournalDraftChange('detail', event.target.value)}
            rows={7}
            placeholder="เขียนความคิดสั้น ๆ ของคุณตรงนี้"
            className="mt-4 w-full rounded-[1.5rem] border border-[#d7e2dc] bg-white/80 p-4 text-sm leading-7 text-[#173940] outline-none"
          />
          <button
            type="button"
            onClick={onSaveJournal}
            className="mt-4 min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
          >
            บันทึก journal
          </button>
          {journalMessage ? (
            <p className="mt-3 text-sm text-[#5e726b]">{journalMessage}</p>
          ) : null}
        </DashboardCard>
      </div>

      <DashboardCard
        title="ประวัติ AI Snapshot"
        subtitle="รวมสรุปจาก AI ที่คุณเคยบันทึกไว้ในเครื่อง เพื่อย้อนกลับมาทบทวนได้ง่าย"
      >
        <div className="grid gap-4">
          {portfolio.aiSnapshots.length ? (
            portfolio.aiSnapshots.map((snapshot) => (
              <div
                key={snapshot.id}
                className="rounded-[1.5rem] border border-[#d8e3dd] bg-white/70 p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-base font-semibold text-[#173940]">{snapshot.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#7a8e86]">
                      {new Date(snapshot.createdAt).toLocaleString('th-TH')}
                    </p>
                  </div>
                  {snapshot.note ? (
                    <div className="rounded-full bg-[#eef3ef] px-3 py-1 text-xs text-[#5d716a]">
                      {snapshot.note}
                    </div>
                  ) : null}
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#23444d]">
                  {snapshot.content}
                </p>
              </div>
            ))
          ) : (
            <EmptyState
              title="ยังไม่มีประวัติ AI Snapshot"
              detail="เมื่อคุณบันทึกสรุปจาก AI แล้ว รายการย้อนหลังจะมาแสดงตรงนี้"
            />
          )}
        </div>
      </DashboardCard>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DashboardCard
          title="ส่ง Feedback"
          subtitle="ช่วยบอกทีมว่าอะไรเวิร์กหรืออะไรควรปรับ เพื่อให้ Beginner Mode ใช้งานง่ายขึ้นในช่วง beta"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onFeedbackDraftChange('type', 'general')}
              className={`min-h-12 rounded-full border px-4 py-3 text-sm font-medium transition ${
                feedbackDraft.type === 'general'
                  ? 'border-[#173940] bg-[#173940] text-[#edf3ef]'
                  : 'border-[#c7d6cf] bg-white/80 text-[#173940]'
              }`}
            >
              ส่ง Feedback
            </button>
            <button
              type="button"
              onClick={() => onFeedbackDraftChange('type', 'confused')}
              className={`min-h-12 rounded-full border px-4 py-3 text-sm font-medium transition ${
                feedbackDraft.type === 'confused'
                  ? 'border-[#173940] bg-[#173940] text-[#edf3ef]'
                  : 'border-[#c7d6cf] bg-white/80 text-[#173940]'
              }`}
            >
              จุดที่งง / อยากให้ปรับ
            </button>
          </div>
          <textarea
            value={feedbackDraft.message}
            onChange={(event) => onFeedbackDraftChange('message', event.target.value)}
            rows={6}
            placeholder="บอกทีมสั้น ๆ ว่าคุณชอบตรงไหน หรือยังติดอะไรอยู่"
            className="mt-4 w-full rounded-[1.5rem] border border-[#d7e2dc] bg-white/80 p-4 text-sm leading-7 text-[#173940] outline-none"
          />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onSendFeedback}
              className="min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
            >
              บันทึก Feedback ในเครื่อง
            </button>
            <a
              href="mailto:beta@aequitas.local?subject=Aequitas%20Beginner%20Mode%20Feedback"
              className="flex min-h-12 items-center justify-center rounded-full border border-[#c7d6cf] bg-white/80 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
            >
              เปิดอีเมลส่ง Feedback
            </a>
          </div>
          {feedbackMessage ? <p className="mt-3 text-sm text-[#5e726b]">{feedbackMessage}</p> : null}
        </DashboardCard>

        <DashboardCard
          title="Feedback ล่าสุด"
          subtitle="เก็บไว้ในเครื่องก่อน เพื่อช่วยทบทวนว่าคุณอยากให้ทีมปรับอะไรบ้าง"
        >
          {latestFeedback ? (
            <div className="rounded-[1.5rem] bg-[#f4f7f4] p-5">
              <p className="text-base font-semibold text-[#173940]">
                {latestFeedback.type === 'confused' ? 'จุดที่งง / อยากให้ปรับ' : 'Feedback ทั่วไป'}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#7a8e86]">
                {new Date(latestFeedback.createdAt).toLocaleString('th-TH')}
              </p>
              <p className="mt-4 text-sm leading-7 text-[#23444d]">{latestFeedback.message}</p>
            </div>
          ) : (
            <EmptyState
              title="ยังไม่มี Feedback"
              detail="ถ้ารู้สึกว่ามีจุดไหนยังงงหรืออยากให้ปรับ ลองบันทึกไว้ให้ทีมดูได้เลย"
            />
          )}
        </DashboardCard>
      </div>

      <DashboardCard
        title="รายการถือครองล่าสุด"
        subtitle="ตัวอย่างรายการจาก Holdings จริงที่ถูกเก็บไว้ใน Portfolio Core"
      >
        {holdingsPreview.length ? (
          <div className="grid gap-3">
            {holdingsPreview.map((holding) => (
              <div
                key={holding.id}
                className="flex flex-col gap-3 rounded-[1.4rem] border border-[#d8e3dd] bg-white/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-base font-semibold text-[#173940]">{holding.name}</p>
                  <p className="mt-1 text-sm text-[#5e726b]">
                    {holding.currency} • {holding.quantity} หน่วย
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-sm text-[#60746d]">มูลค่า</p>
                  <p className="mt-1 text-base font-semibold text-[#173940]">
                    {formatCurrency(holding.marketValue)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="ยังไม่มีพอร์ต"
            detail="เริ่มจากนำเข้าข้อมูลจริง หรือกดปุ่ม “ลองดูตัวอย่างพอร์ต” เพื่อสำรวจหน้าจอก่อนก็ได้"
            action={
              <button
                type="button"
                onClick={onLoadSample}
                className="min-h-12 rounded-full bg-[#173940] px-5 py-3 text-sm font-medium text-[#edf3ef] transition hover:bg-[#102b31]"
              >
                ลองดูตัวอย่างพอร์ต
              </button>
            }
          />
        )}
      </DashboardCard>
    </div>
  )
}
