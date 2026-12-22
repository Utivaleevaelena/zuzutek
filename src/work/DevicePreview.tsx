import { useEffect, useRef, useState, type ReactNode } from 'react'
import { sitePath } from '../sitePaths.ts'
const STALL_AFTER = 20000

type DeviceScreen = {
  id: string
  label: string
  frameTitle: string
  viewport: { width: number; height: number }
  fallback: { src: string; width: number; height: number; alt: string }
}

export type SitePreview = {
  siteUrl: string
  /** False when the site refuses to be framed (X-Frame-Options): the devices then show screenshots only. */
  embeddable: boolean
  explore: string
  exit: string
  loading: string
  unavailable: string
  link: string
  devices: readonly DeviceScreen[]
}

type DeviceProps = {
  site: SitePreview
  device: DeviceScreen
  /** The block is close to the viewport, so the live site may load. */
  near: boolean
  /** The site could not be reached at all. */
  unreachable: boolean
}

/** One device frame. The site renders at the device's own viewport and is scaled to fit, so its breakpoints stay real. */
function Device({ site, device, near, unreachable }: DeviceProps) {
  const [loaded, setLoaded] = useState(false)
  const [stalled, setStalled] = useState(false)
  const [exploring, setExploring] = useState(false)
  const screenRef = useRef<HTMLDivElement>(null)
  const live = loaded && !unreachable
  const active = live && exploring

  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return
    const fit = new ResizeObserver(([entry]) => {
      screen.style.setProperty('--jms-scale', String(entry.contentRect.width / device.viewport.width))
    })
    fit.observe(screen)
    return () => fit.disconnect()
  }, [device.viewport.width])

  // A slow site keeps loading behind the screenshot; the status just stops promising it.
  useEffect(() => {
    if (!near || loaded) return
    const timer = window.setTimeout(() => setStalled(true), STALL_AFTER)
    return () => window.clearTimeout(timer)
  }, [near, loaded])

  return (
    <div className={`jms-device jms-device--${device.id}`} role="group" aria-label={device.label}>
      <div className="jms-device__bar">
        <p className="jms-device__label">{device.label}</p>
        {live && (
          <button
            className="jms-device__button"
            type="button"
            aria-label={`${active ? site.exit : site.explore}: ${device.label}`}
            onClick={() => setExploring(!active)}
          >
            {active ? site.exit : site.explore}
          </button>
        )}
        <p className="jms-device__status" role="status">
          {!live && near && (unreachable || stalled ? site.unavailable : site.loading)}
        </p>
      </div>
      <div className="jms-device__body">
        <div
          className="jms-device__screen"
          ref={screenRef}
          data-active={active}
          style={{ aspectRatio: `${device.viewport.width} / ${device.viewport.height}` }}
          // Pointer shortcut only; the button above is the accessible control.
          onClick={live && !active ? () => setExploring(true) : undefined}
        >
          <img
            src={sitePath(device.fallback.src)}
            width={device.fallback.width}
            height={device.fallback.height}
            alt={device.fallback.alt}
            aria-hidden={live || undefined}
            loading="lazy"
          />
          {near && !unreachable && (
            <iframe
              title={device.frameTitle}
              sandbox="allow-scripts allow-same-origin"
              allow="payment 'none'"
              referrerPolicy="no-referrer"
              width={device.viewport.width}
              height={device.viewport.height}
              data-live={live}
              inert={!active}
              onLoad={() => setLoaded(true)}
              src={site.siteUrl}
            />
          )}
        </div>
      </div>
      {device.id === 'desktop' && <div className="jms-device__stand" aria-hidden="true" />}
    </div>
  )
}

/** The client's real site in a monitor and a phone, with screenshots as the fallback (DEC-081). */
export function DevicePreview({ site, children }: { site: SitePreview; children?: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const [unreachable, setUnreachable] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root || !site.embeddable) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [site.embeddable])

  // An iframe also fires `load` for the browser's own error page, so check separately that the site can be reached.
  useEffect(() => {
    if (!near) return
    const controller = new AbortController()
    fetch(site.siteUrl, { mode: 'no-cors', referrerPolicy: 'no-referrer', signal: controller.signal }).catch(() => {
      if (!controller.signal.aborted) setUnreachable(true)
    })
    return () => controller.abort()
  }, [near, site.siteUrl])

  return (
    <figure className="jms-devices" ref={rootRef}>
      <div className="jms-devices__stage">
        {site.devices.map((device) => (
          <Device key={device.id} site={site} device={device} near={near} unreachable={unreachable} />
        ))}
      </div>
      <a className="jms-devices__link" href={site.siteUrl} target="_blank" rel="noopener noreferrer">
        {site.link}
      </a>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  )
}
