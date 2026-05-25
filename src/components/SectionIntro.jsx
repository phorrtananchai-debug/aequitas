function SectionIntro({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'

  return (
    <div className={`stack-4 max-w-3xl ${alignment}`}>
      <p className="type-eyebrow">{eyebrow}</p>
      <h2 className="type-section measure-reading-tight">{title}</h2>
      <p className="type-body measure-reading">{description}</p>
    </div>
  )
}

export default SectionIntro
