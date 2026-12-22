import '../jms-case.css'
import '../universum-case.css'
import '../accounting-case.css'
import { track } from '../analytics.ts'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { accounting } from '../work/accounting.ts'
import { Capture } from '../work/Capture.tsx'

/** /work/accounting-firm: the shared case layout in the client's colors, plus Before & After pairs. */
export function AccountingCaseStudy() {
  const { meta, back, hero, start, scope, decisions, comparison, closing } = accounting

  usePageMeta(meta.title, meta.description)

  return (
    <article className="jms uni acc" aria-labelledby="acc-title">
      <header className="jms-shell jms-hero">
        <a className="jms-back" href={sitePath(back.href)}>
          <span aria-hidden="true">←</span> {back.label}
        </a>
        <div className="jms-hero__grid">
          <div>
            <p className="jms-eyebrow">{hero.eyebrow}</p>
            <h1 id="acc-title">{hero.title}</h1>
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

      <section className="jms-section jms-shell" id="overview" aria-labelledby="acc-start-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{start.eyebrow}</p>
            <h2 id="acc-start-title">{start.headline}</h2>
          </div>
          <p className="jms-copy">{start.body}</p>
        </div>
        <h3 className="jms-eyebrow acc-scope__title">{scope.title}</h3>
        <ul className="acc-scope">
          {scope.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {decisions.map(({ id, eyebrow, headline, body, captures }) => (
        <section className={`jms-section acc-decision acc-decision--${id}`} aria-labelledby={`acc-${id}-title`} key={id}>
          <div className="jms-shell">
            <div className="jms-intro">
              <div>
                <p className="jms-eyebrow">{eyebrow}</p>
                <h2 id={`acc-${id}-title`}>{headline}</h2>
              </div>
              <p className="jms-copy">{body}</p>
            </div>
            <div className="acc-captures">
              {captures.map((capture) => (
                <Capture key={capture.src} capture={capture} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="jms-section jms-shell" aria-labelledby="acc-comparison-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{comparison.eyebrow}</p>
            <h2 id="acc-comparison-title">{comparison.headline}</h2>
          </div>
          <p className="jms-copy">{comparison.body}</p>
        </div>
        <ol className="acc-pairs">
          {comparison.pairs.map(({ title, narrow, before, after, images }, i) => (
            <li className={narrow ? 'acc-pair acc-pair--narrow' : 'acc-pair'} key={title}>
              <h3>
                <span aria-hidden="true">{i + 1}</span> {title}
              </h3>
              <div className="acc-pair__grid">
                {[
                  { label: comparison.beforeLabel, text: before, image: images[0] },
                  { label: comparison.afterLabel, text: after, image: images[1] },
                ].map(({ label, text, image }) => (
                  <figure key={label}>
                    <img src={sitePath(image.src)} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
                    <figcaption>
                      <strong>{label}</strong> {text}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="acc-note">
          <p>{comparison.note}</p>
          <Capture capture={comparison.noteCapture} />
        </div>
      </section>

      <section className="jms-close" aria-labelledby="acc-closing-title">
        <div className="jms-section jms-shell">
          <h2 id="acc-closing-title">{closing.headline}</h2>
          <p className="jms-copy">{closing.body}</p>
          <a
            className="btn btn--primary"
            href={sitePath(closing.cta.href)}
            onClick={() => track('primary_cta_click', { cta_id: closing.cta.ctaId, source: 'work_accounting_firm' })}
          >
            {closing.cta.label}
          </a>
        </div>
      </section>
    </article>
  )
}
