export function PageHero({
  eyebrow,

  title,

  accent,

  text,
}: {
  eyebrow: string

  title: string

  accent: string

  text: string
}) {
  return (
    <section className="page-hero section-shell">
      <div className="eyebrow">
        <span /> {eyebrow}
      </div>
      <div className="page-hero-grid">
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p>{text}</p>
      </div>
    </section>
  )
}
