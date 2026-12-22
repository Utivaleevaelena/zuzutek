import '../jms-case.css'
import '../universum-case.css'
import '../budrysowka-case.css'
import { track } from '../analytics.ts'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { budrysowka } from '../work/budrysowka.ts'
import { Capture } from '../work/Capture.tsx'
import { DevicePreview } from '../work/DevicePreview.tsx'

/** /work/budrysowka: the shared case layout in the client's colors. */
export function BudrysowkaCaseStudy() {
  const { meta, back, hero, about, preview, gallery, calculator, form, mobile, summary, closing } = budrysowka

  usePageMeta(meta.title, meta.description)

  return (
    <article className="jms uni bud" aria-labelledby="bud-title">
      <header className="jms-shell jms-hero">
        <a className="jms-back" href={sitePath(back.href)}>
          <span aria-hidden="true">←</span> {back.label}
        </a>
        <div className="jms-hero__grid">
          <div>
            <p className="jms-eyebrow">{hero.eyebrow}</p>
            <h1 id="bud-title" lang="pl">
              {hero.title}
            </h1>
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
      </header>

      <section className="jms-section jms-shell" id="overview" aria-labelledby="bud-about-title">
        <div className="jms-intro bud-about">
          <div>
            <p className="jms-eyebrow">{about.eyebrow}</p>
            <h2 id="bud-about-title">{about.headline}</h2>
          </div>
          <div>
            <p className="jms-copy">{about.body}</p>
            <h3>{about.workTitle}</h3>
            <p className="jms-copy">{about.work}</p>
          </div>
        </div>
      </section>

      <section className="jms-section jms-program" aria-labelledby="bud-preview-title">
        <div className="jms-shell">
          <p className="jms-eyebrow">{preview.eyebrow}</p>
          <h2 id="bud-preview-title">{preview.headline}</h2>
          <p className="jms-copy">{preview.body}</p>
          <DevicePreview site={preview.site} />
        </div>
      </section>

      <section className="jms-section jms-shell" aria-labelledby="bud-gallery-title">
        <div className="jms-intro">
          <div>
            <p className="jms-eyebrow">{gallery.eyebrow}</p>
            <h2 id="bud-gallery-title">{gallery.headline}</h2>
          </div>
          <p className="jms-copy">{gallery.body}</p>
        </div>
        <div className="bud-pair">
          {gallery.captures.map((capture) => (
            <Capture key={capture.src} capture={capture} />
          ))}
        </div>
      </section>

      <section className="jms-section jms-ticket" aria-labelledby="bud-calculator-title">
        <div className="jms-shell">
          <div className="jms-intro">
            <div>
              <p className="jms-eyebrow">{calculator.eyebrow}</p>
              <h2 id="bud-calculator-title">{calculator.headline}</h2>
            </div>
            <p className="jms-copy">{calculator.body}</p>
          </div>
          <div className="bud-pair">
            {calculator.captures.map((capture) => (
              <Capture key={capture.src} capture={capture} />
            ))}
          </div>
          <p className="bud-caption">{calculator.caption}</p>
        </div>
      </section>

      <section className="jms-section jms-shell bud-form" aria-labelledby="bud-form-title">
        <div>
          <p className="jms-eyebrow">{form.eyebrow}</p>
          <h2 id="bud-form-title">{form.headline}</h2>
          <p className="jms-copy">{form.body}</p>
        </div>
        <Capture capture={form.capture} />
      </section>

      <section className="jms-section jms-mobile" aria-labelledby="bud-mobile-title">
        <div className="jms-shell jms-mobile__grid">
          <div>
            <p className="jms-eyebrow">{mobile.eyebrow}</p>
            <h2 id="bud-mobile-title">{mobile.headline}</h2>
            <p className="jms-copy">{mobile.body}</p>
          </div>
          <div className="jms-mobile__captures">
            {mobile.captures.map((capture) => (
              <Capture key={capture.src} capture={capture} />
            ))}
          </div>
        </div>
      </section>

      <section className="jms-section jms-shell jms-delivered" aria-labelledby="bud-summary-title">
        <h2 id="bud-summary-title">{summary.headline}</h2>
        <ul>
          {summary.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="jms-close" aria-labelledby="bud-closing-title">
        <div className="jms-section jms-shell">
          <h2 id="bud-closing-title">{closing.headline}</h2>
          <p className="jms-copy">{closing.body}</p>
          <a
            className="btn btn--primary"
            href={sitePath(closing.cta.href)}
            onClick={() => track('primary_cta_click', { cta_id: closing.cta.ctaId, source: 'work_budrysowka' })}
          >
            {closing.cta.label}
          </a>
        </div>
      </section>
    </article>
  )
}
