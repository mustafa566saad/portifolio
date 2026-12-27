'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './icons'

const links = ['About', 'Work', 'Skills', 'Experience', 'Contact']

export function Header() {
  const [day, setDay] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    setDay(document.documentElement.dataset.theme === 'day')
    const bar = header.current!
    const anchors = [...bar.querySelectorAll<HTMLAnchorElement>('nav a')]
    const sections = anchors.map(a => document.querySelector(a.hash)!)
    function sync() {
      bar.classList.toggle('solid', window.scrollY > 50)
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      const active = atEnd ? anchors.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .4)
      anchors.forEach((link, i) => {
        if (i === active) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({preventScroll: true})
    const events = new AbortController()
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }, { signal: events.signal })
    document.addEventListener('pointerdown', outside, { signal: events.signal })
    document.addEventListener('focusin', outside, { signal: events.signal })
    return () => events.abort()
  }, [open])

  function toggleTheme() {
    const change = () => {
      const mode = day ? 'night' : 'day'
      document.documentElement.dataset.theme = mode
      try { localStorage.setItem('ms-theme', mode) } catch {}
      setDay(!day)
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
    const rect = document.querySelector('.face')!.getBoundingClientRect()
    const start = rect.bottom > 0 ? rect : document.querySelector('.theme')!.getBoundingClientRect()
    const x = start.left + start.width / 2
    const y = start.top + start.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(change).ready.then(() => {
      document.documentElement.animate({
        clipPath: [0, radius].map(r => 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)')
      }, {duration: 730, easing: 'cubic-bezier(.22,.73,.23,1)', pseudoElement: '::view-transition-new(root)'})
    }).catch(() => {}) // A subsequent theme change may interrupt the transition.
  }

  return (
    <header ref={header} className={open ? 'open' : ''} onClick={e => {
      if ((e.target as Element).closest('a')) setOpen(false)
    }}>
      <a href="#home" className="brand" aria-label="Mustafa Saad home"><Icon name="mark" /></a>
      <nav id="nav" aria-label="Main navigation">
        {links.map(label => (
          <a key={label} href={'#' + label.toLowerCase()} aria-label={label}>
            <span aria-hidden="true">{Array.from(label, (char, index) =>
              <i key={index} style={{ transitionDelay: index * 16 + 'ms' }}>{char}</i>)}</span>
          </a>
        ))}
      </nav>
      <button ref={menu} className="round menu" aria-label="Toggle navigation" aria-controls="nav" aria-expanded={open}
        onClick={() => setOpen(value => !value)}><span /></button>
      <div className="actions">
        <button className="round theme" aria-label={day ? 'Switch to dark mode' : 'Switch to light mode'} onClick={toggleTheme}>
          <svg className="sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.4"/><path d="M12 1v2.6M12 20.4V23M1 12h2.6M20.4 12H23M4.2 4.2 6 6M18 18l1.8 1.8M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>
          <svg className="moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.6 14.5A10 10 0 0 1 9.5 2.4a9.8 9.8 0 1 0 12.1 12.1Z"/></svg>
        </button>
        <a className="pill cv" href="/Mustafa-Saad-SWE.pdf" target="_blank" rel="noopener">Open CV <Icon /></a>
      </div>
    </header>
  )
}
