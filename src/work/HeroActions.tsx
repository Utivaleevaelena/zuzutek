import { SiteLink } from './SiteLink.tsx'

/** The two buttons on the first screen of every case: the real website and the story below. */
export const HeroActions = ({ slug, cta }: { slug: string; cta: string }) => (
  <div className="jms-hero__actions">
    <SiteLink className="btn btn--primary" slug={slug} />
    <a className="jms-hero__jump" href="#overview">
      {cta} <span aria-hidden="true">↓</span>
    </a>
  </div>
)
