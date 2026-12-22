import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useRevealOnce } from '../guided/hooks.ts'
import { useReducedMotion } from '../workflow/hooks.ts'

export interface RouteCard {
  id: string
  /** Short label above the checkpoint (wide screens). */
  label?: string
  content: ReactNode
}

/** Cards on the drawn amber route: the v1 "starting routes" look and one-time reveal, for any number of cards. */
export function RouteCards({ cards, columns }: { cards: RouteCard[]; columns: 3 | 4 }) {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const revealed = useRevealOnce(listRef, 0.35)
  const cls = [
    'ar-routes',
    columns === 4 && 'ar-routes--4',
    'is-enhanced',
    (revealed || reduced) && 'is-revealed',
    reduced && 'is-reduced',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <ol ref={listRef} className={cls}>
      {cards.map((card, i) => {
        // Every row of the grid replays the same left-to-right sequence.
        const step = i % columns
        const style = { '--seg-delay': `${step * 360}ms`, '--card-delay': `${250 + step * 340}ms` } as CSSProperties
        return (
          <li key={card.id} className="ar-cell" style={style}>
            <div className="ar-route" aria-hidden="true">
              {card.label && <span className="ar-route__label">{card.label}</span>}
              <span className="ar-cp" />
              <span className="ar-seg" />
              <span className="ar-curve">
                <svg viewBox="0 0 100 24" preserveAspectRatio="none" focusable="false">
                  <path d="M0 12 C 14 12, 28 3, 50 12 C 72 21, 86 12, 100 12" />
                </svg>
              </span>
              {i === cards.length - 1 && (
                <svg className="ar-flag" viewBox="0 0 24 32" focusable="false">
                  <path d="M5 30V3" />
                  <path d="M5 4h14l-4 5 4 5H5z" />
                </svg>
              )}
            </div>
            <article className="ar-card">{card.content}</article>
          </li>
        )
      })}
    </ol>
  )
}

export const CardArrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d="M3 10h13M11 5l5 5-5 5" />
  </svg>
)
