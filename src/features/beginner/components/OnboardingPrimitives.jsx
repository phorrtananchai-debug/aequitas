export function ProgressIndicator({ steps, currentStep }) {
  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="stack-2">
          <p className="type-eyebrow">Beginner Mode</p>
          <p className="metric-value num-neutral text-[var(--ae-text)]">
            ขั้นตอนที่ {currentStep + 1} จาก {steps.length}
          </p>
        </div>
        <div className="soft-badge">{steps[currentStep]}</div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-9">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`h-2 rounded-full transition-all duration-200 ${
              index <= currentStep ? 'bg-[var(--ae-accent)]' : 'bg-[var(--ae-accent-soft)]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function StepCard({ eyebrow, title, description, children, aside }) {
  return (
    <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="surface-card p-6 sm:p-8">
        <div className="stack-4">
          <p className="type-eyebrow">{eyebrow}</p>
          <h1 className="type-hero measure-reading-tight">{title}</h1>
          <p className="type-body measure-reading">{description}</p>
        </div>
        <div className="mt-8">{children}</div>
      </div>
      <aside className="surface-card-soft p-6 sm:p-7">{aside}</aside>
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
      className={`surface-subcard w-full p-5 text-left transition duration-200 hover:-translate-y-[1px] ${
        selected ? 'border-[var(--ae-accent)] bg-[var(--ae-accent-soft)]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="stack-3">
          <p className="type-card-title">{title}</p>
          <p className="type-caption">{description}</p>
        </div>
        <span className={`soft-badge ${selected ? '' : 'bg-[var(--ae-surface-muted)] text-[var(--ae-text-soft)]'}`}>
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
      <button type="button" onClick={onBack} className="btn-base btn-secondary">
        {backLabel}
      </button>
      <div className="flex flex-col gap-3 sm:flex-row">
        {secondaryAction}
        <button type="button" onClick={onNext} disabled={nextDisabled} className="btn-base btn-primary">
          {nextLabel}
        </button>
      </div>
    </div>
  )
}

export function NotePanel({ title, body, items }) {
  return (
    <div className="stack-4">
      <p className="type-eyebrow">{title}</p>
      <p className="type-caption">{body}</p>
      {items ? (
        <div className="stack-3">
          {items.map((item) => (
            <div key={item} className="surface-subcard px-4 py-3 text-sm leading-7 text-[var(--ae-text-soft)]">
              {item}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
