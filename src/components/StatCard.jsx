function StatCard({ label, value, detail }) {
  return (
    <article className="rounded-[1.75rem] border border-white/55 bg-white/72 p-6 shadow-[0_20px_60px_rgba(18,37,41,0.08)] backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#7a8d88]">
        {label}
      </p>
      <p className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#14343d]">
        {value}
      </p>
      <p className="mt-2 text-sm leading-7 text-[#5b6f75]">{detail}</p>
    </article>
  )
}

export default StatCard
