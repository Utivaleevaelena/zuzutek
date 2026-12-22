import { useEffect } from 'react'
import '../jms-case.css'
import { track } from '../analytics.ts'
import { sitePath } from '../sitePaths.ts'
import { DevicePreview } from '../work/DevicePreview.tsx'
import { jms2027 } from '../work/jms2027.ts'

type CaptureProps = {
  capture: { src: string; width: number; height: number; alt: string; caption: string }
  className?: string
}

const Capture = ({ capture, className = '' }: CaptureProps) => (
  <figure className={`jms-capture ${className}`.trim()}>
    <img src={sitePath(capture.src)} width={capture.width} height={capture.height} alt={capture.alt} loading="lazy" />
    <figcaption>{capture.caption}</figcaption>
  </figure>
)

/** /work/strasbourg-conference — first v2 portfolio case (DEC-078, DEC-079). */
export function JmsCaseStudy() {
  const { title, description, back, hero, challenge, program, registration, identity, mobile, delivered, closing } = jms2027

  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = meta?.content
    document.title = title
    if (meta) meta.content = description
    return () => {
      document.title = previousTitle
      if (meta && previousDescription !== undefined) meta.content = previousDescription
    }
  }, [title, description])

  return (
    <article className="jms" aria-labelledby="jms-title">
      <header className="jms-shell jms-hero">
        <a className="jms-back" href={sitePath(back.href)}>
          <span aria-hidden="true">←</span> {back.label}
        </a>
        <div className="jms-hero__grid">
          <div>
            <p className="jms-eyebrow">{hero.eyebrow}</p>
            <h1 id="jms-title" lang="fr">
              {hero.headline.map((line) => (
                <span key={line}>{line} </span>
              ))}
              <span className="jms-hero__year">{hero.year}</span>
            </h1>
            <p className="jms-hero__lead">{hero.lead}</p>
            <a className="jms-hero__jump" href="#overview">
              {hero.cta} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="jms-cover" style={{ backgroundImage: `url("${sitePath(hero.backdrop)}")` }}>
            <img src={sitePath(hero.image.src)} width={hero.image.width} height={hero.image.height} alt={hero.image.alt} />
          </div>
        </div>
        <dl className="jms-facts">
          {hero.facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="jms-section jms-shell" id="overview" aria-labelledby="jms-overview-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{challenge.eyebrow}</p>
            <h2 id="jms-overview-title">{challenge.headline}</h2>
          </div>
          <p className="jms-copy">{challenge.body}</p>
        </div>
        <ol className="jms-journey" aria-label={challenge.journeyLabel}>
          {challenge.journey.map((step, i) => (
            <li key={step}>
              <span aria-hidden="true">0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="jms-section jms-program" aria-labelledby="jms-program-title">
        <div className="jms-shell jms-program__grid">
          <div>
            <p className="jms-eyebrow">{program.eyebrow}</p>
            <h2 id="jms-program-title">{program.headline}</h2>
            <p className="jms-copy">{program.body}</p>
          </div>
          <div className="jms-program__captures">
            {program.captures.map((capture) => (
              <Capture key={capture.src} capture={capture} />
            ))}
          </div>
        </div>
      </section>

      <section className="jms-section jms-ticket" aria-labelledby="jms-ticket-title">
        <div className="jms-shell jms-ticket__grid">
          <div>
            <p className="jms-eyebrow">{registration.eyebrow}</p>
            <h2 id="jms-ticket-title">{registration.headline}</h2>
            <p className="jms-copy">{registration.body}</p>
          </div>
          <Capture capture={registration.capture} />
        </div>
      </section>

      <section className="jms-section jms-shell" id="event-identity" aria-labelledby="jms-identity-title">
        <p className="jms-eyebrow">{identity.eyebrow}</p>
        <h2 id="jms-identity-title">{identity.headline}</h2>
        <p className="jms-copy">{identity.body}</p>
        <DevicePreview />
      </section>

      <section className="jms-section jms-mobile" aria-labelledby="jms-mobile-title">
        <div className="jms-shell jms-mobile__grid">
          <div>
            <p className="jms-eyebrow">{mobile.eyebrow}</p>
            <h2 id="jms-mobile-title">{mobile.headline}</h2>
            <p className="jms-copy">{mobile.body}</p>
          </div>
          <div className="jms-mobile__captures">
            {mobile.captures.map((capture) => (
              <Capture key={capture.src} capture={capture} />
            ))}
          </div>
        </div>
      </section>

      <section className="jms-section jms-shell jms-delivered" aria-labelledby="jms-delivered-title">
        <h2 id="jms-delivered-title">{delivered.headline}</h2>
        <ul>
          {delivered.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="jms-close" aria-labelledby="jms-closing-title">
        <div className="jms-section jms-shell">
          <h2 id="jms-closing-title">{closing.headline}</h2>
          <p className="jms-copy">{closing.body}</p>
          <a
            className="btn btn--primary"
            href={sitePath(closing.cta.href)}
            onClick={() => track('primary_cta_click', { cta_id: closing.cta.ctaId, source: 'work_strasbourg_conference' })}
          >
            {closing.cta.label}
          </a>
        </div>
      </section>
    </article>
  )
}
