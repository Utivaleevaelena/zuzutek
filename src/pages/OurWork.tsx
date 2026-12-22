import '../atlas.css'
import '../home.css'
import { track } from '../analytics.ts'
import { CardArrow, RouteCards } from '../atlas/RouteCards.tsx'
import { ourWorkContent } from '../home/content.ts'
import pageMeta from '../pageMeta.json'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { CaseIcon } from '../work/CaseIcon.tsx'
import { cases } from '../work/cases.ts'

const { headline, lead, cardCta, contact } = ourWorkContent

/** /work: the catalog of finished cases, from the same list as Selected Work, on the site's route cards. */
export function OurWork() {
  usePageMeta(pageMeta.work.title, pageMeta.work.description)

  return (
    <section className="ar ar--hero" aria-labelledby="our-work-title">
      <div className="ar-inner">
        <header className="ar-head">
          <h1 id="our-work-title" className="ar-title ar-title--page">
            {headline}
          </h1>
          <p className="ar-body">{lead}</p>
        </header>
        <RouteCards
          columns={3}
          cards={cases.map((item) => ({
            id: item.slug,
            label: item.type.toUpperCase(),
            content: (
              <>
                <CaseIcon image={item.image} />
                <p className="ar-price__billing work-card__type">{item.type}</p>
                <h2 className="ar-card__name">{item.title}</h2>
                <p className="ar-card__promise">{item.summary}</p>
                <a className="ar-card__link" href={sitePath(item.href)} aria-label={`${cardCta}: ${item.title}`}>
                  <span>{cardCta}</span>
                  <CardArrow />
                </a>
              </>
            ),
          }))}
        />
        <a
          className="btn btn--primary ar-cta work-cta"
          href={sitePath(contact.href)}
          onClick={() => track('primary_cta_click', { cta_id: 'work_discuss_project', source: 'our_work' })}
        >
          {contact.label}
          <CardArrow />
        </a>
      </div>
    </section>
  )
}
