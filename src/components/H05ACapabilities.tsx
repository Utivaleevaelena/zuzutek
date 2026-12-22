import { useRef, type CSSProperties } from 'react'
import '../atlas.css'
import { useRevealOnce } from '../guided/hooks.ts'
import { homeContent } from '../home/content.ts'
import { sitePath } from '../sitePaths.ts'
import { cases } from '../work/cases.ts'
import { useReducedMotion } from '../workflow/hooks.ts'

/** H05A with v2 content: three services as markers on the amber line, each with its finished cases (Home). */
export function H05ACapabilities() {
  const { services } = homeContent
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const revealed = useRevealOnce(listRef, 0.35)
  const cls = ['ar-caps ar-caps--services is-enhanced', (revealed || reduced) && 'is-revealed', reduced && 'is-reduced']
    .filter(Boolean)
    .join(' ')

  return (
    <section id="services" className="ar ar--h05a" aria-labelledby="ar-h05a-title">
      <div className="ar-inner">
        <header className="ar-head">
          <h2 id="ar-h05a-title" className="ar-title ar-title--grow">
            {services.headline}
          </h2>
          <p className="ar-eyebrow ar-eyebrow--spaced">{services.eyebrow}</p>
        </header>
        <ol ref={listRef} className={cls}>
          {services.items.map((item, i) => (
            <li key={item.title} id={item.id} style={{ '--i': i, '--stagger': '80ms' } as CSSProperties}>
              <a className="ar-cap" href={sitePath(services.href)}>
                <span className="ar-cap__ring" aria-hidden="true" />
                <span className="ar-cap__num" aria-hidden="true">{`0${i + 1}`}</span>
                <img className="ar-cap__icon" src={sitePath(item.icon)} width={36} height={36} alt="" />
                <h3 className="ar-cap__name">{item.title}</h3>
              </a>
              <div className="ar-cap__more">
                <p>{item.body}</p>
                {cases
                  .filter(({ category }) => category === item.category)
                  .map((example) => (
                    <a className="ar-cap__example" key={example.slug} href={sitePath(example.href)}>
                      {services.exampleLabel}: {example.title}
                    </a>
                  ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
