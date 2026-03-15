function Section({ id, eyebrow, title, description, children, accent = 'dark' }) {
  const accentClass =
    accent === 'light'
      ? 'panel-light text-slate-900'
      : 'panel text-slate-100'

  return (
    <section id={id} className={`p-6 md:p-10 ${accentClass}`}>
      <div className="mb-8 max-w-3xl md:mb-10">
        {eyebrow ? (
          <p className={`section-kicker ${accent === 'light' ? 'text-cyan-700' : 'text-cyan-300'}`}>{eyebrow}</p>
        ) : null}
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        {description ? (
          <p
            className={`mt-4 max-w-2xl text-base leading-7 md:text-lg ${
              accent === 'light' ? 'text-slate-600' : 'text-slate-300'
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export default Section
