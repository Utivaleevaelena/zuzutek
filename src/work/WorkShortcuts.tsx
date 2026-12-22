import { useEffect, useRef, useState } from 'react'
import { sitePath } from '../sitePaths.ts'
import { CaseIcon } from './CaseIcon.tsx'
import { cases, type WorkCase } from './cases.ts'
import { SiteLink } from './SiteLink.tsx'

type ShortcutProps = {
  item: WorkCase
  /** The choice between the real website and the case study is shown over the icon. */
  chosen: boolean
  onChoose: (chosen: boolean) => void
}

/**
 * A desktop-style shortcut. Pressing it offers two ways in: the real website or the case study.
 * The note is a tooltip with a mouse or keyboard, and plain text under the label on touch screens.
 */
function Shortcut({ item, chosen, onChoose }: ShortcutProps) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const open = hovered || focused || chosen
  const noteId = `work-note-${item.slug}`
  const choiceId = `work-choice-${item.slug}`

  useEffect(() => {
    if (!open) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (chosen) {
        onChoose(false)
        buttonRef.current?.focus()
        return
      }
      setHovered(false)
      setFocused(false)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [open, chosen, onChoose])

  useEffect(() => {
    if (!chosen) return
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) onChoose(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [chosen, onChoose])

  return (
    <li
      className="work-shortcut"
      ref={rootRef}
      data-open={open}
      onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onBlur={(event) => {
        // Tabbing past the choice closes it; switching to another window does not.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onChoose(false)
      }}
    >
      <button
        className="work-shortcut__button"
        type="button"
        ref={buttonRef}
        aria-expanded={chosen}
        aria-controls={choiceId}
        aria-describedby={noteId}
        onClick={() => onChoose(!chosen)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <CaseIcon image={item.image} />
        <span className="work-shortcut__type">{item.type}</span>
      </button>
      <div className="work-shortcut__choice" id={choiceId} role="group" aria-label={item.title} hidden={!chosen}>
        <SiteLink slug={item.slug} onClick={() => onChoose(false)} />
        <a href={sitePath(item.href)}>See how we made it</a>
      </div>
      <div className="work-shortcut__note" id={noteId}>
        <strong>{item.title}</strong>
        <span>{item.summary}</span>
      </div>
    </li>
  )
}

export function WorkShortcuts() {
  const [chosenSlug, setChosenSlug] = useState<string | null>(null)

  return (
    <ul className="work-shortcuts">
      {cases.map((item) => (
        <Shortcut
          key={item.slug}
          item={item}
          chosen={chosenSlug === item.slug}
          onChoose={(chosen) => setChosenSlug((current) => (chosen ? item.slug : current === item.slug ? null : current))}
        />
      ))}
    </ul>
  )
}
