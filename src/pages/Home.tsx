import { useEffect } from 'react'
import '../home.css'
import { track } from '../analytics.ts'
import { footerContent } from '../footer/content.ts'
import { homeContent } from '../home/content.ts'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { WorkShortcuts } from '../work/WorkShortcuts.tsx'

const { meta, hero, selectedWork, services, process, engagement, contact } = homeContent
const click = (ctaId: string) => () => track('primary_cta_click', { cta_id: ctaId, source: 'home' })

/** v2 Home: portfolio first (DEC-076, DEC-077, DEC-083). */
export function Home() {
  usePageMeta(meta.title, meta.description)

  // The sections exist only after React renders, so a link like /#contact from another page needs a second look.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="v2">
      <section className="v2-shell v2-hero" aria-labelledby="home-title">
        <div>
          <p className="v2-kicker">{hero.kicker}</p>
          <h1 id="home-title">{hero.headline}</h1>
          <p className="v2-lead">{hero.lead}</p>
          <div className="v2-actions">
            <a className="btn btn--primary" href={sitePath(hero.work.href)} onClick={click(hero.work.ctaId)}>
              {hero.work.label}
            </a>
            <a className="btn v2-btn" href={sitePath(hero.contact.href)} onClick={click(hero.contact.ctaId)}>
              {hero.contact.label}
            </a>
          </div>
        </div>
        <figure className="v2-hero__art">
          <img src={sitePath(hero.image.src)} width={hero.image.width} height={hero.image.height} alt={hero.image.alt} />
          <figcaption>{hero.image.caption}</figcaption>
        </figure>
      </section>

      <section className="v2-band v2-work" id="selected-work" aria-labelledby="selected-work-title">
        <div className="v2-shell">
          <h2 id="selected-work-title">{selectedWork.headline}</h2>
          <WorkShortcuts />
        </div>
      </section>

      <section className="v2-band v2-band--light" id="services" aria-labelledby="services-title">
        <div className="v2-shell">
          <h2 id="services-title">{services.headline}</h2>
          <ul className="v2-grid v2-grid--3">
            {services.items.map((item) => (
              <li key={item.title} id={item.id}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v2-band" id="how-we-work" aria-labelledby="how-we-work-title">
        <div className="v2-shell">
          <h2 id="how-we-work-title">{process.headline}</h2>
          <ol className="v2-grid v2-grid--4">
            {process.steps.map((step, i) => (
              <li key={step.title}>
                <span className="v2-step" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-band v2-band--light" id="engagement" aria-labelledby="engagement-title">
        <div className="v2-shell">
          <h2 id="engagement-title">{engagement.headline}</h2>
          <ul className="v2-grid v2-grid--4 v2-prices">
            {engagement.options.map((option) => (
              <li key={option.title}>
                <h3>{option.title}</h3>
                <p className="v2-rate">{option.rate}</p>
                <p>{option.body}</p>
                <a className="v2-textlink" href={sitePath('/#contact')} onClick={click(option.ctaId)}>
                  {option.cta}
                </a>
              </li>
            ))}
          </ul>
          <p className="v2-fine">{engagement.note}</p>
        </div>
      </section>

      <section className="v2-band" id="contact" aria-labelledby="contact-title">
        <div className="v2-shell">
          <h2 id="contact-title">{contact.headline}</h2>
          <p className="v2-lead">{contact.lead}</p>
          <p className="v2-email">
            <span>{contact.emailLabel}</span> {footerContent.footer.contact}
          </p>
        </div>
      </section>
    </div>
  )
}
