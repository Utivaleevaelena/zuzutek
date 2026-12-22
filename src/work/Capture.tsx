import { sitePath } from '../sitePaths.ts'

type CaptureProps = {
  capture: { src: string; width: number; height: number; alt: string; caption: string }
}

/** A captioned screenshot in a case study. */
export const Capture = ({ capture }: CaptureProps) => (
  <figure className="jms-capture">
    <img src={sitePath(capture.src)} width={capture.width} height={capture.height} alt={capture.alt} loading="lazy" />
    <figcaption>{capture.caption}</figcaption>
  </figure>
)
