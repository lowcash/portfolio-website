type SectionInViewInput = {
  /** Document offsets of the sections, in page order. */
  tops: readonly number[]
  scrollY: number
  maxScroll: number
  viewportHeight: number
  /** Distance an anchor jump leaves above a section (html scroll-padding). */
  anchorOffset: number
  /** The section last clicked in the bar, or -1. */
  clicked?: number
}

/**
 * A section becomes current when its top edge passes this share of the viewport. Late enough that the window of the
 * second-last section stays a few hundred pixels tall even at the end of the page, so a wheel flick cannot skip it.
 */
const LINE = 0.6
/** Tolerance for fractional scroll positions. */
const SLACK = 2

/**
 * Index of the section in view, or -1 above the first one.
 *
 * The last sections can be too short to reach the line before the page ends, so each start is limited to the end of the
 * page, and never comes before the anchor position of the previous section: a click on "About" marks About, not Contact.
 * On a screen so tall that several sections share the end of the page, the clicked one is current there.
 */
export function sectionInView({
  tops,
  scrollY,
  maxScroll,
  viewportHeight,
  anchorOffset,
  clicked = -1,
}: SectionInViewInput): number {
  let current = -1

  if (scrollY <= 8) {
    return current
  }

  if (clicked >= 0 && scrollY >= maxScroll - SLACK && tops[clicked] - anchorOffset >= maxScroll - SLACK) {
    return clicked
  }

  tops.forEach((top, index) => {
    const previousAnchor = index > 0 ? tops[index - 1] - anchorOffset + SLACK : 0
    const start = Math.min(Math.max(top - viewportHeight * LINE, previousAnchor), maxScroll - SLACK)
    if (scrollY >= start) {
      current = index
    }
  })

  return current
}
