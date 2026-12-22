import { useEffect, useRef, useState } from 'react'
import { sitePath } from '../sitePaths.ts'
import { jms2027 } from './jms2027.ts'

const DESKTOP = '(min-width: 900px)'
const LOAD_TIMEOUT = 15000

type Preview = 'closed' | 'loading' | 'open' | 'unavailable'

/** Laptop frame: the event cover by default; on desktop a button swaps in the real JMS site. */
export function LaptopPreview() {
  const { identity } = jms2027
  const [preview, setPreview] = useState<Preview>('closed')
  const attempt = useRef<AbortController | null>(null)
  const active = preview === 'loading' || preview === 'open'

  const stop = (next: Preview) => {
    attempt.current?.abort()
    attempt.current = null
    setPreview(next)
  }

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP)
    const closeOnNarrow = (event: MediaQueryListEvent) => {
      if (event.matches) return
      attempt.current?.abort()
      attempt.current = null
      setPreview('closed')
    }
    desktop.addEventListener('change', closeOnNarrow)
    return () => {
      desktop.removeEventListener('change', closeOnNarrow)
      attempt.current?.abort()
    }
  }, [])

  // A stalled load goes back to the cover instead of leaving a blank screen.
  useEffect(() => {
    if (preview !== 'loading') return
    const timer = window.setTimeout(() => setPreview('unavailable'), LOAD_TIMEOUT)
    return () => window.clearTimeout(timer)
  }, [preview])

  const toggle = () => {
    if (active) return stop('closed')
    if (!window.matchMedia(DESKTOP).matches) return
    const controller = new AbortController()
    attempt.current = controller
    setPreview('loading')
    // An iframe also fires `load` for the browser's own error page, so check separately that the site can be reached.
    fetch(identity.siteUrl, { mode: 'no-cors', referrerPolicy: 'no-referrer', signal: controller.signal }).catch(() => {
      if (!controller.signal.aborted) setPreview('unavailable')
    })
  }

  return (
    <figure className="jms-laptop">
      <div className="jms-laptop__controls">
        <button
          className="jms-laptop__button"
          type="button"
          aria-expanded={active}
          aria-controls="jms-preview-screen"
          onClick={toggle}
        >
          {active ? identity.close : identity.load}
        </button>
        <a className="jms-laptop__link" href={identity.siteUrl} target="_blank" rel="noopener noreferrer">
          {identity.link}
        </a>
      </div>
      <p className="jms-laptop__status" role="status">
        {preview === 'loading' && identity.loading}
        {preview === 'unavailable' && identity.unavailable}
      </p>
      <div className="jms-laptop__lid">
        <div className="jms-laptop__screen" id="jms-preview-screen">
          <img
            src={sitePath(identity.cover.src)}
            width={identity.cover.width}
            height={identity.cover.height}
            alt={identity.cover.alt}
            aria-hidden={preview === 'open' || undefined}
            loading="lazy"
          />
          {active && (
            <iframe
              title={identity.frameTitle}
              sandbox="allow-scripts allow-same-origin"
              allow="payment 'none'"
              referrerPolicy="no-referrer"
              data-ready={preview === 'open'}
              onLoad={() => setPreview((current) => (current === 'loading' ? 'open' : current))}
              src={identity.siteUrl}
            />
          )}
        </div>
      </div>
      <div className="jms-laptop__base" aria-hidden="true" />
      <figcaption>
        <span lang="fr">{identity.caption}</span> · {identity.captionNote}
      </figcaption>
    </figure>
  )
}
