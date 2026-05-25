function FeatureCard({ eyebrow, title, description, items }) {
  return (
    <article className="rounded-[2rem] border border-white/55 bg-white/78 p-7 shadow-[0_24px_70px_rgba(18,37,41,0.08)] backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#6f847f]">
        {eyebrow}
      </p>
      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#16343d]">
        {title}
      </h3>
      <p className="mt-4 max-w-xl text-sm leading-7 text-[#52666d]">
        {description}
      </p>
      <ul className="mt-6 space-y-3 text-sm text-[#26454d]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-1.5 h-2 w-2 rounded-full bg-[#9fb7af]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default FeatureCard
