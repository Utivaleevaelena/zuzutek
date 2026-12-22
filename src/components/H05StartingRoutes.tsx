import '../atlas.css'
import { track } from '../analytics.ts'
import { CardArrow, RouteCards } from '../atlas/RouteCards.tsx'
import { homeContent } from '../home/content.ts'
import { sitePath } from '../sitePaths.ts'

/** H05 with v2 content: four engagement options on the amber route (Home). */
export function H05StartingRoutes() {
  const { engagement } = homeContent
  return (
    <section id="engagement" className="ar ar--h05" aria-labelledby="ar-h05-title">
      <div className="ar-inner">
        <header className="ar-head">
          <p className="ar-eyebrow">{engagement.eyebrow}</p>
          <h2 id="ar-h05-title" className="ar-title">
            {engagement.headline}
          </h2>
        </header>
        <RouteCards
          columns={4}
          cards={engagement.options.map((option, i) => ({
            id: option.id,
            content: (
              <>
                <div className="ar-card__top">
                  <span className="ar-card__num">{`0${i + 1}`}</span>
                </div>
                <img className="ar-card__icon" src={sitePath(option.icon)} width={56} height={56} alt="" />
                <h3 className="ar-card__name">{option.title}</h3>
                <p className="ar-price">
                  {option.from && <span className="ar-price__billing">{option.from} </span>}
                  <span className={`ar-price__amount${option.from ? '' : ' ar-price__amount--text'}`}>{option.price}</span>
                </p>
                <p className="ar-card__promise">{option.body}</p>
                <a
                  className="ar-card__link"
                  href={sitePath(engagement.href)}
                  onClick={() => track('package_select', { package_id: option.id, source: 'home' })}
                >
                  <span>{option.cta}</span>
                  <CardArrow />
                </a>
              </>
            ),
          }))}
        />
        <p className="ar-note">
          <img src={sitePath(engagement.noteIcon)} width={32} height={32} alt="" />
          <span>{engagement.note}</span>
        </p>
      </div>
    </section>
  )
}
