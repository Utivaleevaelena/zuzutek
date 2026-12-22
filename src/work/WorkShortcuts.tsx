import { useEffect, useState } from 'react'
import { sitePath } from '../sitePaths.ts'
import { CaseIcon } from './CaseIcon.tsx'
import { cases, type WorkCase } from './cases.ts'

/** A desktop-style shortcut. The note is a tooltip with a mouse or keyboard, and plain text under the label on touch screens. */
function Shortcut({ item }: { item: WorkCase }) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const open = hovered || focused
  const noteId = `work-note-${item.slug}`

  useEffect(() => {
    if (!open) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setHovered(false)
      setFocused(false)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [open])

  return (
    <li
      className="work-shortcut"
      data-open={open}
      onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
    >
      <a
        href={sitePath(item.href)}
        aria-describedby={noteId}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <CaseIcon image={item.image} />
        <span className="work-shortcut__type">{item.type}</span>
      </a>
      <div className="work-shortcut__note" id={noteId}>
        <strong>{item.title}</strong>
        <span>{item.summary}</span>
      </div>
    </li>
  )
}

export function WorkShortcuts() {
  return (
    <ul className="work-shortcuts">
      {cases.map((item) => (
        <Shortcut key={item.slug} item={item} />
      ))}
    </ul>
  )
}
