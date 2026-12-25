'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Progressively reveals below-the-fold sections with smooth easing as they
 * enter the viewport. Respects prefers-reduced-motion and skips the first
 * (hero) section on every route so above-the-fold content is always instant.
 */
export function MotionObserver() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section')).slice(1)
    if (sections.length === 0) return

    const viewportH = window.innerHeight || 900

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect()
      if (rect.top < viewportH * 0.92) {
        section.dataset.scrollReveal = 'visible'
      } else {
        section.dataset.scrollReveal = 'pending'
      }
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.dataset.scrollReveal = 'visible'
            observer.unobserve(el)
          }
        })
      },
      {
        rootMargin: '0px 0px -48px 0px',
        threshold: 0.06,
      },
    )

    sections.forEach((section) => {
      if (section.dataset.scrollReveal === 'pending') {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [pathname])

  return null
}

