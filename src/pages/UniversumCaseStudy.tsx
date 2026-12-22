import '../jms-case.css'
import '../universum-case.css'
import { track } from '../analytics.ts'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { Capture } from '../work/Capture.tsx'
import { universum } from '../work/universum.ts'

/** /work/universum: same page pattern as the JMS case, in the client's own colors. */
export function UniversumCaseStudy() {
  const { meta, back, hero, challenge, approach, solution, screens, form, mobile, event, closing } = universum

  usePageMeta(meta.title, meta.description)

  return (
    <article className="jms uni" aria-labelledby="uni-title">
      <header className="jms-shell jms-hero">
        <a className="jms-back" href={sitePath(back.href)}>
          <span aria-hidden="true">←</span> {back.label}
        </a>
        <div className="jms-hero__grid">
          <div>
            <p className="jms-eyebrow">{hero.eyebrow}</p>
            <h1 id="uni-title">{hero.title}</h1>
            <p className="uni-subtitle">{hero.subtitle}</p>
            <p className="jms-hero__lead">{hero.lead}</p>
            <a className="jms-hero__jump" href="#overview">
              {hero.cta} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <img
            className="uni-cover"
            src={sitePath(hero.cover.src)}
            width={hero.cover.width}
            height={hero.cover.height}
            alt={hero.cover.alt}
          />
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

      <section className="jms-section jms-shell" id="overview" aria-labelledby="uni-overview-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{challenge.eyebrow}</p>
            <h2 id="uni-overview-title">{challenge.headline}</h2>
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

      <section className="jms-section jms-ticket" aria-labelledby="uni-approach-title">
        <div className="jms-shell">
          <div className="jms-intro">
            <div>
              <p className="jms-eyebrow">{approach.eyebrow}</p>
              <h2 id="uni-approach-title">{approach.headline}</h2>
            </div>
            <p className="jms-copy">{approach.body}</p>
          </div>
          <ol className="uni-steps">
            {approach.steps.map((step, i) => (
              <li key={step}>
                <span aria-hidden="true">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="jms-section jms-program" aria-labelledby="uni-solution-title">
        <div className="jms-shell jms-program__grid">
          <div>
            <p className="jms-eyebrow">{solution.eyebrow}</p>
            <h2 id="uni-solution-title">{solution.headline}</h2>
            <p className="jms-copy">{solution.body}</p>
          </div>
          <Capture capture={solution.capture} />
        </div>
      </section>

      <section className="jms-section jms-shell" aria-labelledby="uni-screens-title">
        <p className="jms-eyebrow">{screens.eyebrow}</p>
        <h2 id="uni-screens-title">{screens.headline}</h2>
        <div className="uni-screens">
          {screens.captures.map((capture) => (
            <Capture key={capture.src} capture={capture} />
          ))}
        </div>
      </section>

      <section className="jms-section jms-ticket" aria-labelledby="uni-form-title">
        <div className="jms-shell jms-ticket__grid">
          <div>
            <p className="jms-eyebrow">{form.eyebrow}</p>
            <h2 id="uni-form-title">{form.headline}</h2>
            <p className="jms-copy">{form.body}</p>
            <figure className="uni-quote">
              <blockquote>“{form.quote}”</blockquote>
              <figcaption>{form.quoteSource}</figcaption>
            </figure>
          </div>
          <div className="jms-program__captures">
            {form.captures.map((capture) => (
              <Capture key={capture.src} capture={capture} />
            ))}
          </div>
        </div>
      </section>

      <section className="jms-section jms-mobile" aria-labelledby="uni-mobile-title">
        <div className="jms-shell jms-mobile__grid">
          <div>
            <p className="jms-eyebrow">{mobile.eyebrow}</p>
            <h2 id="uni-mobile-title">{mobile.headline}</h2>
            <p className="jms-copy">{mobile.body}</p>
          </div>
          <div className="jms-mobile__captures">
            <Capture capture={mobile.capture} />
          </div>
        </div>
        <div className="jms-shell uni-devices">
          <div className="jms-devices__stage">
            {mobile.devices.map(({ id, label, src, width, height, alt }) => (
              <div className={`jms-device jms-device--${id}`} key={id}>
                <p className="jms-device__label">{label}</p>
                <div className="jms-device__body">
                  <div className="jms-device__screen" style={{ aspectRatio: `${width} / ${height}` }}>
                    <img src={sitePath(src)} width={width} height={height} alt={alt} loading="lazy" />
                  </div>
                </div>
                {id === 'desktop' && <div className="jms-device__stand" aria-hidden="true" />}
              </div>
            ))}
          </div>
          <a className="jms-devices__link" href={mobile.link.href} target="_blank" rel="noopener noreferrer">
            {mobile.link.label}
          </a>
        </div>
      </section>

      <section className="jms-section jms-shell" aria-labelledby="uni-event-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{event.eyebrow}</p>
            <h2 id="uni-event-title">{event.headline}</h2>
          </div>
          <p className="jms-copy">{event.body}</p>
        </div>
      </section>

      <section className="jms-close" aria-labelledby="uni-closing-title">
        <div className="jms-section jms-shell">
          <h2 id="uni-closing-title">{closing.headline}</h2>
          <p className="jms-copy">{closing.body}</p>
          <a
            className="btn btn--primary"
            href={sitePath(closing.cta.href)}
            onClick={() => track('primary_cta_click', { cta_id: closing.cta.ctaId, source: 'work_universum' })}
          >
            {closing.cta.label}
          </a>
        </div>
      </section>
    </article>
  )
}
