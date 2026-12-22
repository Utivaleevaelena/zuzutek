import '../home.css'
import { track } from '../analytics.ts'
import { homeContent, ourWorkContent } from '../home/content.ts'
import { sitePath } from '../sitePaths.ts'
import { usePageMeta } from '../usePageMeta.ts'
import { CaseIcon } from '../work/CaseIcon.tsx'
import { cases } from '../work/cases.ts'

const { meta, headline, lead, cardCta } = ourWorkContent
const { contact } = homeContent.hero

/** /work: the catalog of finished cases, from the same list as Selected Work. */
export function OurWork() {
  usePageMeta(meta.title, meta.description)

  return (
    <div className="v2">
      <section className="v2-shell v2-catalog" aria-labelledby="our-work-title">
        <h1 id="our-work-title">{headline}</h1>
        <p className="v2-lead">{lead}</p>
        <ul className="work-cards">
          {cases.map((item) => (
            <li className="work-card" key={item.slug}>
              <CaseIcon image={item.image} />
              <div>
                <p className="v2-kicker">{item.type}</p>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <a className="v2-textlink" href={sitePath(item.href)} aria-label={`${cardCta}: ${item.title}`}>
                  {cardCta}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <a
          className="btn btn--primary"
          href={sitePath(contact.href)}
          onClick={() => track('primary_cta_click', { cta_id: 'work_discuss_project', source: 'our_work' })}
        >
          {contact.label}
        </a>
      </section>
    </div>
  )
}
