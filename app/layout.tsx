import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Samuel Leonardo Nainggolan',
  description: 'Software Developer with expertise in full-stack web development.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site-outer">
          <div className="site-frame">{children}</div>
        </div>
      </body>
    </html>
  )
}
