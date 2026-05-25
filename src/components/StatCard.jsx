function StatCard({ label, value, detail }) {
  return (
    <article className="surface-subcard p-5 sm:p-6">
      <p className="type-eyebrow">{label}</p>
      <p className="num-display num-neutral mt-4">
        {value}
      </p>
      <p className="mt-3 text-sm leading-7 text-[var(--ae-text-soft)]">{detail}</p>
    </article>
  )
}

export default StatCard
