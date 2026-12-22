import { useEffect } from 'react'
import '../home.css'
import { H01ProcessTrailhead } from '../components/H01ProcessTrailhead.tsx'
import { H04GuidedWorlds } from '../components/H04GuidedWorlds.tsx'
import { H05ACapabilities } from '../components/H05ACapabilities.tsx'
import { H05StartingRoutes } from '../components/H05StartingRoutes.tsx'
import { H08BringOneProcess } from '../components/H08BringOneProcess.tsx'
import { homeContent } from '../home/content.ts'
import pageMeta from '../pageMeta.json'
import { usePageMeta } from '../usePageMeta.ts'
import { WorkShortcuts } from '../work/WorkShortcuts.tsx'

/** v2 Home (DEC-083, DEC-084): new content in the existing blocks, plus Selected Work. */
export function Home() {
  usePageMeta(pageMeta.home.title, pageMeta.home.description)

  // The sections exist only after React renders, so a link like /#contact from another page needs a second look.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <H01ProcessTrailhead />
      <section className="v2-work" id="selected-work" aria-labelledby="selected-work-title">
        <div className="v2-work__inner">
          <h2 id="selected-work-title">{homeContent.selectedWork.headline}</h2>
          <WorkShortcuts />
        </div>
      </section>
      {/* Services */}
      <H05ACapabilities />
      {/* How We Work */}
      <H04GuidedWorlds />
      {/* Engagement Options */}
      <H05StartingRoutes />
      {/* Contact */}
      <H08BringOneProcess />
    </>
  )
}
