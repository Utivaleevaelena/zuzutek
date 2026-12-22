import { useEffect } from 'react'

/** Client-side title and description. scripts/prepare-pages.mjs writes the same values into the static HTML of each route. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = meta?.content
    document.title = title
    if (meta) meta.content = description
    return () => {
      document.title = previousTitle
      if (meta && previousDescription !== undefined) meta.content = previousDescription
    }
  }, [title, description])
}
