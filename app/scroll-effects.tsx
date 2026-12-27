'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'

const clamp = gsap.utils.clamp(0, 1)

export function ScrollEffects() {
  useEffect(() => {
    const initialHash = location.hash
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = document.getElementById('home')!
      const header = document.querySelector('header')!
      const path = document.querySelector<HTMLElement>('.projects')!
      const projects = [...path.querySelectorAll('article')]
      const skills = document.getElementById('skills')!
      const stage = skills.querySelector<HTMLElement>('.stage')!
      const track = skills.querySelector<HTMLElement>('.track')!
      const count = track.childElementCount
      const arrival = .72
      let frame = 0

      // Each bend of the line reaches its project halfway down the row.
      function update() {
        frame = 0
        const height = window.innerHeight
        const home = hero.getBoundingClientRect()
        const rows = projects.map(row => row.getBoundingClientRect())
        const section = skills.getBoundingClientRect()
        const viewport = stage.offsetHeight
        hero.style.setProperty('--progress', String(clamp(-home.top / home.height)))
        let pan = 0
        rows.forEach(({top, height: rowHeight}, i) => {
          const fill = clamp((height * .76 - top) / rowHeight)
          const reveal = clamp((fill - .05) / .3)
          const center = clamp((height * .54 - top) / rowHeight)
          pan += (i % 2 ? -1 : 1) * Math.sin(Math.PI * center)
          projects[i].style.setProperty('--fill', fill * 100 + '%')
          projects[i].style.setProperty('--dot', String(clamp((fill - .47) / .05)))
          projects[i].style.setProperty('--reveal', String(reveal))
        })
        path.style.setProperty('--pan', pan * 2.7 + 'vw')
        if (skills.classList.contains('horizontal')) {
          // Let the final project clear the viewport before opening the skills panel.
          const travel = -section.top / viewport
          const entry = clamp((travel - .08) / (arrival - .08))
          const opening = entry * entry * (3 - 2 * entry)
          const bar = clamp(Math.max(-travel / .2, (travel - .08) / .28))
          header.style.setProperty('--bar', String(bar))
          header.toggleAttribute('data-cleared', bar === 0)
          const progress = clamp((travel - arrival) / (section.height / viewport - 1 - arrival))
          // Hold each category still for part of its travel so every list is readable.
          const step = progress * (count - 1)
          const t = clamp((step % 1 - .16) / .68)
          const slide = Math.floor(step) + t * t * (3 - 2 * t)
          skills.style.setProperty('--entry', String(opening))
          skills.style.setProperty('--slide', String(slide))
          skills.style.setProperty('--completion', String((slide + 1) / count))
          skills.style.setProperty('--turn', (progress * 225 + opening * 90) + 'deg')
        }
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(update)
      }
      function measure() {
        // Leave the lists stacked on short screens and at large text zoom.
        skills.classList.add('horizontal')
        if (track.scrollHeight > track.clientHeight || stage.clientHeight < 510) {
          skills.classList.remove('horizontal')
          header.style.removeProperty('--bar')
          header.removeAttribute('data-cleared')
        }
        update()
      }
      skills.style.setProperty('--steps', String(count - 1))
      skills.style.setProperty('--arrival', arrival * 100 + 'svh')
      measure()
      const observer = new ResizeObserver(schedule)
      observer.observe(document.body)
      const events = new AbortController()
      window.addEventListener('scroll', schedule, { passive: true, signal: events.signal })
      window.addEventListener('resize', measure, { signal: events.signal })
      document.fonts.addEventListener('loadingdone', measure, { signal: events.signal })
      return () => {
        events.abort()
        observer.disconnect()
        cancelAnimationFrame(frame)
        skills.classList.remove('horizontal')
        header.style.removeProperty('--bar')
        header.removeAttribute('data-cleared')
        for (const el of [hero, path, skills, ...projects]) el.removeAttribute('style')
      }
    })
    // The browser can follow a fragment before the horizontal section has its final height.
    let cancelled = false
    if (initialHash) {
      document.fonts.ready.then(() => {
        if (cancelled || location.hash !== initialHash) return
        document.getElementById(initialHash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      })
    }
    return () => {
      cancelled = true
      media.revert()
    }
  }, [])
  return null
}
