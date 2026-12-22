import records from './cases.json'

type SiteLinkProps = {
  slug: string
  className?: string
  onClick?: () => void
}

/** Opens the client's real website in a new tab. The address lives in the case record. */
export function SiteLink({ slug, className, onClick }: SiteLinkProps) {
  const { siteUrl, title } = records.find((record) => record.slug === slug)!

  return (
    <a
      className={className}
      href={siteUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit website: ${title} (new tab)`}
      onClick={onClick}
    >
      {/* U+FE0E keeps the arrow from turning into an emoji on phones. */}
      Visit website <span aria-hidden="true">{'↗\uFE0E'}</span>
    </a>
  )
}
