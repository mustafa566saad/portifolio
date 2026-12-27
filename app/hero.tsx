'use client'

import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { Glasses } from './glasses'
import { createSky } from './sky'

export function Hero() {
  const [wearing, setWearing] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit',
    })
    const update = () => setTime(clock.format(new Date()))
    update()
    const timer = setInterval(update, 10000)
    const hero = document.querySelector<HTMLElement>('.hero')!
    const sky = createSky(hero.querySelector('canvas')!)
    const colors = new MutationObserver(() => sky.draw())
    colors.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const media = gsap.matchMedia()
    media.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const track = hero.querySelector<SVGPathElement>('.orbit:not(.back) path')!
      const star = hero.querySelector('.spark')!
      const length = track.getTotalLength()
      const cursor = { position: .83 }
      function placeStar() {
        const p = track.getPointAtLength(length * cursor.position)
        star.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ')')
      }
      placeStar()
      const follow = gsap.quickTo(cursor, 'position', {duration: .75, ease: 'power3.out', onUpdate: placeStar})
      const move = (event: PointerEvent) => {
        const box = hero.getBoundingClientRect()
        follow(.71 + .25 * event.clientX / box.width)
        sky.draw(event.clientX / box.width, (event.clientY - box.top) / box.height)
      }
      const leave = () => { follow(.83); sky.draw() }
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', leave)
      return () => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', leave)
      }
    })
    return () => {
      clearInterval(timer)
      media.revert()
      colors.disconnect()
      sky.destroy()
    }
  }, [])

  return (
    <section className="hero" id="home" aria-labelledby="name">
      <canvas id="sky" aria-hidden="true"></canvas>
      <h1 id="name"><span className="first">Mustafa</span> <span className="last">Saad</span></h1>
      <svg className="orbit back" viewBox="0 0 740 270" aria-hidden="true">
        <path d="M25 207C0 98 679 -40 715 63"/>
      </svg>
      <div className="portrait">
        <img className="night" src="/mustafa-night.webp" alt="" fetchPriority="high" />
        <img className="day" src="/mustafa-day.webp" alt="" />
        <button type="button" className="face" aria-label="Toggle sunglasses" aria-pressed={wearing}
          onClick={() => setWearing(value => !value)} />
        <Glasses />
      </div>
      <svg className="orbit" viewBox="0 0 740 270" aria-hidden="true">
        <path d="M25 207C61 310 740 172 715 63"/>
        <path className="spark" d="M0 -30Q0 -2 30 0Q1 2 0 30Q-1 2 -30 0Q-29 -2 0 -30" transform="translate(639 141)"/>
      </svg>
      <div className="intro">
        <p>Software Engineer</p>
        <a className="pill primary" href="#work">View work <svg aria-hidden="true"><use href="#down"/></svg></a>
      </div>
      <a className="availability" href="#contact"><span></span>Available for work</a>
      <div className="hero-foot">
        <div className="socials">
          <a href="https://github.com/mustafa566saad" aria-label="GitHub" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#git"/></svg></a>
          <a href="https://www.linkedin.com/in/mustafa-saad-423357299/" aria-label="LinkedIn" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#linkedin"/></svg></a>
          <a href="mailto:m.msaad566j@gmail.com" aria-label="Email Mustafa"><svg aria-hidden="true"><use href="#email"/></svg></a>
        </div>
        <a href="#about" className="scroll"><span className="mouse"></span>Scroll to explore</a>
        <span className="location"><svg aria-hidden="true"><use href="#globe"/></svg> Egypt <time>{time}</time></span>
      </div>
    </section>
  )
}
