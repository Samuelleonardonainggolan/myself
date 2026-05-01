'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Technologies', href: '#tech' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--gray-200)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        padding: '0 5%',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          {/* Logo */}
          <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 8,
              background: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 14, color: 'white',
            }}>IS</div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--gray-900)' }}>Samuel Leonardo Nainggolan</span>
          </a>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {links.map(l => (
              <a key={l.label} href={l.href} style={{
                textDecoration: 'none', fontSize: 14, fontWeight: 500,
                color: 'var(--gray-700)', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-700)'}
              >{l.label}</a>
            ))}
          </div>

          {/* Mobile menu btn */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 4,
            color: 'var(--gray-700)',
          }} className="mob-menu-btn">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0, zIndex: 99,
          background: 'white', borderBottom: '1px solid var(--gray-200)',
          padding: '1rem 5%',
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} style={{
              display: 'block', padding: '10px 0',
              textDecoration: 'none', fontSize: 15, fontWeight: 500,
              color: 'var(--gray-700)', borderBottom: '1px solid var(--gray-100)',
            }}>{l.label}</a>
          ))}
        </div>
      )}

      <style>{`.mob-menu-btn { display: none; } @media(max-width:768px){ .mob-menu-btn { display:block !important; } nav div > a + div { display:none !important; } }`}</style>
    </>
  )
}
