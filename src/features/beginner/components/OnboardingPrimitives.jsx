export function ProgressIndicator({ steps, currentStep }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-[0_16px_48px_rgba(18,37,41,0.08)] backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#7b8e86]">
            Beginner Mode
          </p>
          <p className="mt-2 text-lg font-semibold text-[#173940]">
            ขั้นตอนที่ {currentStep + 1} จาก {steps.length}
          </p>
        </div>
        <div className="rounded-full bg-[#eef3ef] px-3 py-2 text-xs font-medium text-[#5b7069]">
          {steps[currentStep]}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`h-2 flex-1 rounded-full transition-all duration-300 ${
              index <= currentStep ? 'bg-[#1f4b43]' : 'bg-[#d7e3dc]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function StepCard({ eyebrow, title, description, children, aside }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2.2rem] border border-white/75 bg-white/82 p-7 shadow-[0_24px_72px_rgba(18,37,41,0.08)] backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#7a8e86]">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-serif-display text-4xl leading-tight tracking-[-0.04em] text-[#16343d] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-[#586d74]">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
      <aside className="rounded-[2.2rem] border border-[#d8e3dd] bg-[#eff4f0] p-6 shadow-[0_18px_50px_rgba(18,37,41,0.06)] sm:p-7">
        {aside}
      </aside>
    </section>
  )
}

export function ChoiceGrid({ children }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
}

export function ChoiceCard({ title, description, selected, onClick, badge, multiSelect = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-[1.7rem] border p-5 text-left transition duration-200 ${
        selected
          ? 'border-[#1f4b43] bg-[#f4f7f4] shadow-[0_16px_42px_rgba(18,37,41,0.08)]'
          : 'border-[#d7e2dc] bg-[#f9fbf8] hover:border-[#98afa6] hover:bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-[#173940]">{title}</p>
          <p className="mt-3 text-sm leading-7 text-[#60746d]">{description}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            selected ? 'bg-[#173940] text-[#edf3ef]' : 'bg-[#e6eeea] text-[#60746d]'
          }`}
        >
          {badge || (multiSelect ? 'เลือกได้หลายข้อ' : 'เลือก 1 ข้อ')}
        </span>
      </div>
    </button>
  )
}

export function StepActions({
  onBack,
  onNext,
  nextLabel = 'ถัดไป',
  backLabel = 'ย้อนกลับ',
  nextDisabled = false,
  secondaryAction,
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        className="rounded-full border border-[#c7d6cf] bg-white/78 px-5 py-3 text-sm font-medium text-[#173940] transition hover:border-[#173940]"
      >
        {backLabel}
      </button>
      <div className="flex flex-col gap-3 sm:flex-row">
        {secondaryAction}
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className={`rounded-full px-5 py-3 text-sm font-medium transition ${
            nextDisabled
              ? 'cursor-not-allowed bg-[#cfd9d4] text-[#6f817b]'
              : 'bg-[#173940] text-[#edf3ef] hover:bg-[#102b31]'
          }`}
        >
          {nextLabel}
        </button>
      </div>
    </div>
  )
}

export function NotePanel({ title, body, items }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#7a8d85]">{title}</p>
      <p className="mt-4 text-sm leading-7 text-[#5a6f68]">{body}</p>
      {items ? (
        <div className="mt-5 space-y-3">
          {items.map((item) => (
            <div key={item} className="rounded-[1.3rem] bg-white/70 px-4 py-3 text-sm text-[#24454c]">
              {item}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
