import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mustafa Saad — Software Engineer',
  description: 'Selected work by Mustafa Saad, a software engineer in Egypt building .NET backends for education, hiring and commerce.',
  icons: { icon: '/ms.svg' },
}

const restoreTheme = `try { if(localStorage.getItem('ms-theme')==='day') document.documentElement.dataset.theme='day' } catch {}`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  )
}
