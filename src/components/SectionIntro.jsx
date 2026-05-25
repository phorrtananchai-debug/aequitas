function SectionIntro({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#718781]">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif-display text-4xl leading-tight tracking-[-0.035em] text-[#16343d] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-[#556a71]">{description}</p>
    </div>
  )
}

export default SectionIntro
