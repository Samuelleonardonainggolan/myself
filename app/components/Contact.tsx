'use client'
import { Globe, Mail, Send, AtSign } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 5%', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: 48 }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1rem, 3vw, 2.2rem)',
            color: 'var(--gray-900)', lineHeight: 1.15, marginBottom: 8,
          }}>
            Let&apos;s Get in Touch:{' '}
            <span style={{ color: 'var(--red)' }}>Ways to Connect with Me</span>
          </h2>
          <div style={{ width: 56, height: 4, background: 'var(--red)', borderRadius: 2, marginBottom: 20 }} />
          <p style={{ color: 'var(--gray-500)', fontSize: 15, lineHeight: 1.75, maxWidth: 700 }}>
            Thank you for your interest in getting in touch with me. I welcome your feedback, questions, and suggestions.
            If you have a specific question or comment, please feel free to email me directly at{' '}
            <a href="mailto:nainggolansamuel51@gmail.com" style={{ color: 'var(--red)', fontWeight: 600, textDecoration: 'none' }}>
              nainggolansamuel51@gmail.com
            </a>
            . I make an effort to respond to all messages within 24 hours, although it may take me longer during busy periods.
            Finally, if you prefer to connect on social media, you can connect with me using the social media links below:
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 440 }}>
          {[
            {
              icon: <AtSign size={18} />,
              label: 'Follow on Instagram',
              sub: '@sam.leonard0',
              href: 'https://www.instagram.com/sam.leonard0/',
              color: '#E1306C',
              bg: '#FDF2F8',
              border: '#FBCFE8',
            },
            {
              icon: <Globe size={18} />,
              label: 'Follow on LinkedIn',
              sub: 'Samuel Nainggolan',
              href: 'https://www.linkedin.com/in/samuel-nainggolan-9275672a1',
              color: '#0A66C2',
              bg: '#EFF6FF',
              border: '#BFDBFE',
            },
            {
              icon: <Mail size={18} />,
              label: 'nainggolansamuel51@gmail.com',
              sub: 'Preferred contact method',
              href: 'mailto:nainggolansamuel51@gmail.com',
              color: 'var(--red)',
              bg: 'var(--red-light)',
              border: 'rgba(229,50,45,0.2)',
            },
          ].map(s => (
            <a key={s.label} href={s.href} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 18px', borderRadius: 12,
              border: `1.5px solid ${s.border}`, background: s.bg,
              textDecoration: 'none', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color, flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-900)' }}>{s.label}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 1 }}>{s.sub}</div>
              </div>
              <Send size={14} color="var(--gray-300)" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
