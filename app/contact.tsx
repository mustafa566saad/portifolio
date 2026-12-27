'use client'

import { useState, type FormEvent } from 'react'
import { Icon } from './icons'

export function Contact() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setSending(true)
    setStatus('Sending…')
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(15000)
      })
      if (!response.ok) throw new Error('Delivery failed')
      form.reset()
      setStatus('Thanks! Your message was sent.')
    } catch {
      setStatus('Couldn’t confirm delivery. Please email me directly.')
    } finally {
      setSending(false)
    }
  }
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="contact-card content">
        <div className="reach">
          <h2 id="contact-title">
            <img src="/contact-portrait.webp" width="840" height="840" alt="" loading="lazy" />
            <span>Let’s talk</span>
            <span className="over-shirt" aria-hidden="true">Let’s talk</span>
          </h2>
          <p>Have a project in mind or a role on your team?</p>
          <a className="text-link" href="mailto:m.msaad566j@gmail.com">m.msaad566j@gmail.com <Icon /></a>
          <div className="links">
            <a href="https://wa.me/201227693700" target="_blank" rel="noopener">WhatsApp <Icon /></a>
            <a href="https://www.linkedin.com/in/mustafa-saad-423357299/" target="_blank" rel="noopener">LinkedIn <Icon /></a>
          </div>
        </div>
        <form onSubmit={send} action="https://formspree.io/f/xaqakbqk" method="post">
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Message<textarea name="message" required rows={3} maxLength={4000}></textarea></label>
          <button className="pill primary" disabled={sending}>Send message <Icon /></button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  )
}
