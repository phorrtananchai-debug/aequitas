function FeatureCard({ eyebrow, title, description, items }) {
  return (
    <article className="surface-card stack-5 p-6 sm:p-7">
      <p className="type-eyebrow">{eyebrow}</p>
      <div className="stack-3">
        <h3 className="type-section text-[1.85rem] sm:text-[2rem]">{title}</h3>
        <p className="type-caption measure-reading">{description}</p>
      </div>
      <ul className="stack-3 text-sm text-[var(--ae-text)]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-[var(--ae-accent)]/55" />
            <span className="leading-7 text-[var(--ae-text-soft)]">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default FeatureCard
