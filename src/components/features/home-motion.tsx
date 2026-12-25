'use client'

import { useEffect } from 'react'

import { sectionInView } from '@/lib/navigation/section-in-view'
import { subscribeToScrollMetrics } from '@/lib/scroll-metrics'

/** Marks the bar link of the section in view and shows the bar's hairline once the page has moved. */
function followSections() {
  const bar = document.querySelector<HTMLElement>('.pf-bar')
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.pf-bar a[href^="#"]'))
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)))
  let clicked = -1

  const update = () => {
    const root = document.documentElement
    const { scrollY, innerHeight } = window
    const current = sectionInView({
      tops: sections.map((section) => (section ? section.getBoundingClientRect().top + scrollY : Infinity)),
      scrollY,
      maxScroll: root.scrollHeight - innerHeight,
      viewportHeight: innerHeight,
      anchorOffset: Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0,
      clicked,
    })

    bar?.toggleAttribute('data-scrolled', scrollY > 8)
    links.forEach((link, index) => {
      if (index === current) {
        link.setAttribute('aria-current', 'location')
      } else {
        link.removeAttribute('aria-current')
      }
    })
  }

  const onClick = (event: Event) => {
    clicked = links.indexOf(event.currentTarget as HTMLAnchorElement)
    update()
  }
  // scrolling by hand takes over from the last click
  const onManualScroll = () => {
    clicked = -1
  }

  links.forEach((link) => link.addEventListener('click', onClick))
  window.addEventListener('wheel', onManualScroll, { passive: true })
  window.addEventListener('touchmove', onManualScroll, { passive: true })
  const unsubscribe = subscribeToScrollMetrics(update)

  return () => {
    links.forEach((link) => link.removeEventListener('click', onClick))
    window.removeEventListener('wheel', onManualScroll)
    window.removeEventListener('touchmove', onManualScroll)
    unsubscribe()
  }
}

/**
 * Lets blocks and section rules enter once, when they reach the viewport. Only what is still below the screen is held
 * back, so nothing on screen flashes, and without JavaScript or with reduced motion everything is simply there.
 */
function revealOnScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const waiting = Array.from(document.querySelectorAll<HTMLElement>('[data-r], .pf-sec')).filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  )
  const show = (el: HTMLElement) => {
    delete el.dataset.wait
    observer.unobserve(el)
  }
  const observer = new IntersectionObserver(
    (entries) => {
      const last = Math.max(
        -1,
        ...entries.filter((entry) => entry.isIntersecting).map((entry) => waiting.indexOf(entry.target as HTMLElement)),
      )
      // a jump down the page also shows what it passed
      waiting.slice(0, last + 1).forEach(show)
    },
    { rootMargin: '0px 0px -8% 0px' },
  )

  waiting.forEach((el) => {
    el.dataset.wait = ''
    observer.observe(el)
  })

  return () => waiting.forEach(show)
}

/** Motion of the one-page home. Renders nothing; the parallax of the pictures is CSS only (view timelines). */
export function HomeMotion() {
  useEffect(() => {
    const stopFollowing = followSections()
    const stopRevealing = revealOnScroll()

    return () => {
      stopFollowing()
      stopRevealing()
    }
  }, [])

  return null
}
