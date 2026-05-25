function HeroOrbit() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[28rem] items-center justify-center">
      <div className="absolute inset-[11%] rounded-full border border-[var(--ae-border)]" />
      <div className="absolute inset-[24%] rounded-full border border-dashed border-[rgba(30,57,49,0.14)]" />
      <div className="absolute left-[7%] top-[23%] surface-subcard px-4 py-3">
        <p className="type-eyebrow">Private</p>
        <p className="metric-value num-neutral mt-1">Local-first</p>
      </div>
      <div className="absolute bottom-[14%] right-[6%] surface-subcard px-4 py-3">
        <p className="type-eyebrow">Workflow</p>
        <p className="metric-value num-neutral mt-1">Human-confirmed</p>
      </div>
      <div className="relative h-[58%] w-[58%] rounded-full border border-[var(--ae-border)] bg-[linear-gradient(180deg,#fffdf8_0%,#eeebe3_100%)] shadow-[var(--ae-shadow)]">
        <div className="absolute inset-[13%] rounded-full border border-[rgba(30,57,49,0.08)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="type-eyebrow">Aequitas</p>
          <p className="mt-4 text-[clamp(2rem,5vw,3.3rem)] font-semibold tracking-[-0.05em] text-[var(--ae-text)]">
            Calm
          </p>
          <p className="mt-2 text-sm tracking-[0.18em] text-[var(--ae-text-muted)]">
            investment workspace
          </p>
        </div>
      </div>
    </div>
  )
}

export default HeroOrbit
