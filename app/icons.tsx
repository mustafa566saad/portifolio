export function Symbols() {
  return (
    <svg className="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <symbol id="diagonal" viewBox="0 0 24 24"><path d="M5 19 19 5M5.5 5H19v13.5"/></symbol>
    <symbol id="down" viewBox="0 0 24 24"><path d="M12 2v19M4 13l8 8 8-8"/></symbol>
    <symbol id="globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></symbol>
    <symbol id="mark" viewBox="0 0 82 36">
      <path fill="currentColor" d="M0 34 8 2h10l3 16L32 2h11l-8 32h-9l4.5-17L20 31h-5l-3-14-4.2 17zM40 25h19l.8-3.2-11-2.5c-5-1-6.5-4.2-5.4-8.2l.8-3.2Q45.7 2 53 2h22l-2 8.5H54l-.8 3 11.2 2.6q6.5 1.6 5.3 7.1l-1.1 4.5Q67 34 60 34H38z"/>
      <circle cx="76.5" cy="29.5" r="4.5" fill="var(--accent)"/>
    </symbol>
    <symbol id="git" viewBox="0 0 24 24"><path stroke="none" fill="currentColor" d="M12 .8A11.5 11.5 0 0 0 8.36 23.2c.57.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.04-.72.08-.7.08-.7 1.15.09 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.24 3.35.94.1-.74.4-1.24.73-1.52-2.55-.29-5.23-1.28-5.23-5.69 0-1.25.44-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11.1 11.1 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.68 5.39-5.24 5.68.41.36.78 1.06.78 2.14v3.13c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .8Z"/></symbol>
    <symbol id="linkedin" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.4 8.6v10.1h3.2V9.6Zm1.6-5.2a1.85 1.85 0 1 0 .01 3.7A1.85 1.85 0 0 0 6 4.4Zm4 5.2v10.1h3.2v-5c0-1.4.3-2.5 1.94-2.5 1.57 0 1.66 1.3 1.66 2.6v4.9H20v-5.5c0-2.73-.6-4.9-3.83-4.9a3.38 3.38 0 0 0-3.1 1.68V9.6Z"/></symbol>
    <symbol id="email" viewBox="0 0 24 24"><rect x="1.7" y="4" width="20.6" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></symbol>
  </svg>
  )
}

export function Icon({ name = 'diagonal' }: { name?: string }) {
  return <svg aria-hidden="true"><use href={'#' + name} /></svg>
}
