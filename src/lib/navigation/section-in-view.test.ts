import { describe, expect, it } from 'vitest'

import { sectionInView } from './section-in-view'

const page = { tops: [500, 4000, 5000, 5600], viewportHeight: 800, maxScroll: 5250, anchorOffset: 88 }
const at = (scrollY: number, over: Partial<typeof page> = {}) => sectionInView({ ...page, ...over, scrollY })

describe('sectionInView', () => {
  it('marks nothing at the top of the page', () => {
    expect(at(0)).toBe(-1)
    expect(at(0, { tops: [200, 4000, 5000, 5600] })).toBe(-1)
  })

  it('switches when a section passes the line', () => {
    expect(at(179)).toBe(-1)
    expect(at(180)).toBe(0)
    expect(at(3679)).toBe(0)
    expect(at(3680)).toBe(1)
  })

  it('marks each section at its own anchor position', () => {
    page.tops.forEach((top, index) => {
      expect(at(Math.min(top - page.anchorOffset, page.maxScroll))).toBe(index)
    })
  })

  it('keeps a short section before the last one reachable on a tall screen', () => {
    const tall = { viewportHeight: 1400, maxScroll: 4950 }
    expect(at(5000 - 88, tall)).toBe(2)
    expect(at(4950, tall)).toBe(3)
  })

  it('marks the clicked section when several share the end of the page', () => {
    const taller = { ...page, viewportHeight: 1800, maxScroll: 4800, scrollY: 4800 }
    expect(sectionInView(taller)).toBe(3)
    expect(sectionInView({ ...taller, clicked: 2 })).toBe(2)
    expect(sectionInView({ ...taller, clicked: 1 })).toBe(3)
    expect(sectionInView({ ...taller, clicked: 2, scrollY: 4000 })).toBe(1)
  })

  it('marks the last section at the end of the page', () => {
    expect(at(5250)).toBe(3)
    expect(at(5249.4)).toBe(3)
  })
})
