'use client'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const backToTop = () => {
    const hero = document.getElementById('hero')
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer-root" style={{
      background: 'var(--gray-900)', color: 'white',
      padding: '24px 5%',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>
        © 2026 - Samuel Leonardo Nainggolan. All Rights Reserved.
      </p>
      <button
        type="button"
        onClick={backToTop}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 16px', borderRadius: 8,
          background: 'var(--red)', color: 'white', border: 'none', cursor: 'pointer',
          fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--red-dark)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--red)'}
      >
        <ArrowUp size={13} /> Go back to top
      </button>

      <style>{`
        @media (max-width: 680px) {
          .footer-root {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
    </footer>
  )
}