import { sitePath } from '../sitePaths.ts'
import type { WorkCase } from './cases.ts'

/** Square case icon. `zoom` and `origin` in the record crop the artwork, for example past a cut edge. */
export function CaseIcon({ image }: Pick<WorkCase, 'image'>) {
  return (
    <span className="work-icon">
      <img
        src={sitePath(image.src)}
        width={image.width}
        height={image.height}
        alt=""
        style={{ transform: `scale(${image.zoom})`, transformOrigin: image.origin }}
      />
    </span>
  )
}
