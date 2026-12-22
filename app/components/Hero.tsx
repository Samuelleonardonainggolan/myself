'use client'
import { GitBranch, Globe, Mail } from 'lucide-react'
import Image from 'next/image'
import heroPhoto from '@/public/images/foto.jpeg'

export default function Hero() {
  return (
    <section id="hero" className="hero-root" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '84px 5% 72px',
      background: 'white',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: -120, right: -120,
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(229,50,45,0.05) 0%, transparent 72%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -60, left: '18%',
        width: 200, height: 200, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(229,50,45,0.035) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="hero-grid" style={{ maxWidth: 1180, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '3.5rem', alignItems: 'center' }}>
        {/* Left */}
        <div style={{ animation: 'fadeUp 0.8s ease both', paddingTop: 32 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 14px', borderRadius: 999,
            background: 'var(--red-light)', border: '1px solid rgba(229,50,45,0.2)',
            marginBottom: 24,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', animation: 'pulse-dot 2s infinite' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--red)', letterSpacing: '0.04em' }}>Software Developer</span>
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: 'clamp(2.9rem, 5vw, 4.4rem)',
            color: 'var(--gray-900)', lineHeight: 1.1, marginBottom: 20,
          }}>
            Samuel<br />
            <span style={{ color: 'var(--red)' }}>Nainggolan</span>
          </h1>

          {/* Red line */}
          <div style={{ width: 56, height: 4, background: 'var(--red)', borderRadius: 2, marginBottom: 24 }} />

          {/* Bio */}
          <p style={{
            fontSize: 16, color: 'var(--gray-500)', lineHeight: 1.8,
            maxWidth: 560, marginBottom: 36,
          }}>
            I am a Software Developer with expertise in full-stack web and mobile app development. I have experience in building scalable, secure and reliable web applications using various frameworks and technologies. I enjoy solving complex problems and learning new skills. I am passionate about creating high-quality code that follows best practices and industry standards.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
            <a href="#projects" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '11px 24px', borderRadius: 8,
              background: 'var(--red)', color: 'white',
              fontWeight: 600, fontSize: 14, textDecoration: 'none',
              border: '2px solid var(--red)', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--red-dark)'; e.currentTarget.style.borderColor = 'var(--red-dark)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.borderColor = 'var(--red)' }}
            >Projects</a>
            <a href="#contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '11px 24px', borderRadius: 8,
              background: 'transparent', color: 'var(--gray-700)',
              fontWeight: 600, fontSize: 14, textDecoration: 'none',
              border: '2px solid var(--gray-200)', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-700)' }}
            >Contact  →</a>
              <a href="/CV-Samuel%20Leonardo%20Nainggolan.pdf" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '11px 24px', borderRadius: 8,
              background: 'white', color: 'var(--gray-700)',
              fontWeight: 600, fontSize: 14, textDecoration: 'none',
              border: '2px solid var(--gray-200)', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gray-700)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)' }}
            >View Resume</a>
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { icon: <GitBranch size={18} />, href: 'https://github.com/Samuelleonardonainggolan', label: 'GitHub' },
              { icon: <Globe size={18} />, href: 'https://www.linkedin.com/in/samuel-nainggolan-9275672a1', label: 'LinkedIn' },
              { icon: <Mail size={18} />, href: 'mailto:nainggolansamuel51@gmail.com', label: 'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} title={s.label} style={{
                width: 40, height: 40, borderRadius: 10,
                border: '1.5px solid var(--gray-200)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--gray-500)', textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)'; e.currentTarget.style.background = 'var(--red-light)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-500)'; e.currentTarget.style.background = 'transparent' }}
              >{s.icon}</a>
            ))}
          </div>
        </div>

        {/* Right - Photo */}
        <div className="hero-photo-wrap" style={{ animation: 'fadeIn 1s ease 0.3s both', flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 320, height: 500, borderRadius: 34,
            background: 'linear-gradient(145deg, #ef1212 0%, #b90f0f 100%)',
            position: 'relative',
            boxShadow: '0 28px 64px rgba(229,50,45,0.22)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            overflow: 'hidden',
            transform: 'rotate(2deg)',
            border: '1px solid rgba(255,255,255,0.18)',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
            }}>
              <Image
                src={heroPhoto}
                alt="Samuel Nainggolan"
                fill
                preload
                sizes="(max-width: 768px) 70vw, 280px"
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                  background: 'linear-gradient(to top, rgba(17,24,39,0.15), rgba(17,24,39,0.01))',
              }} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          #hero.hero-root {
            min-height: auto !important;
            padding: 56px 5% 40px !important;
          }
          #hero .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 1.8rem !important;
          }
          #hero .hero-photo-wrap {
            order: -1;
          }
          #hero .hero-photo-wrap > div {
            width: min(86vw, 320px) !important;
            height: min(126vw, 460px) !important;
            transform: rotate(0.8deg) !important;
          }
        }
      `}</style>
    </section>
  )
}
