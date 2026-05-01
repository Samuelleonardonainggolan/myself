'use client'
import { Palette } from 'lucide-react'
import { useEffect, useState } from 'react'

type Theme = {
  id: string
  name: string
  vars: Record<string, string>
}

const themes: Theme[] = [
  {
    id: 'crimson',
    name: 'Crimson',
    vars: {
      '--red': '#E5322D',
      '--red-dark': '#C02822',
      '--red-light': '#FDECEA',
      '--gray-50': '#F9FAFB',
      '--gray-100': '#F3F4F6',
      '--gray-200': '#E5E7EB',
      '--gray-400': '#9CA3AF',
      '--gray-500': '#6B7280',
      '--gray-700': '#374151',
      '--gray-900': '#111827',
      '--white': '#FFFFFF',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    vars: {
      '--red': '#0F766E',
      '--red-dark': '#115E59',
      '--red-light': '#DCFCE7',
      '--gray-50': '#F8FAFC',
      '--gray-100': '#EEF2F7',
      '--gray-200': '#DCE3ED',
      '--gray-400': '#94A3B8',
      '--gray-500': '#64748B',
      '--gray-700': '#334155',
      '--gray-900': '#0F172A',
      '--white': '#FFFFFF',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    vars: {
      '--red': '#C2410C',
      '--red-dark': '#9A3412',
      '--red-light': '#FFEDD5',
      '--gray-50': '#FAFAF9',
      '--gray-100': '#F5F5F4',
      '--gray-200': '#E7E5E4',
      '--gray-400': '#A8A29E',
      '--gray-500': '#78716C',
      '--gray-700': '#44403C',
      '--gray-900': '#1C1917',
      '--white': '#FFFFFF',
    },
  },
]

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false)

  const applyTheme = (themeId: string) => {
    const root = document.documentElement
    const theme = themes.find(t => t.id === themeId) || themes[0]
    Object.entries(theme.vars).forEach(([key, value]) => root.style.setProperty(key, value))
    localStorage.setItem('portfolio-theme', theme.id)
  }

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') || themes[0].id
    applyTheme(saved)
  }, [])

  return (
    <div style={{ position: 'fixed', top: 18, right: 18, zIndex: 300 }}>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-label="Toggle theme switcher"
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          border: '1px solid var(--gray-200)',
          background: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
          color: 'var(--gray-700)',
        }}
      >
        <Palette size={16} />
      </button>

      {open && (
        <div style={{
          marginTop: 8,
          background: 'white',
          border: '1px solid var(--gray-200)',
          borderRadius: 12,
          padding: 10,
          width: 156,
          boxShadow: '0 10px 28px rgba(0,0,0,0.1)',
        }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 8, letterSpacing: '0.04em' }}>THEME</p>
          {themes.map(theme => (
            <button
              key={theme.id}
              type="button"
              onClick={() => applyTheme(theme.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 8px',
                border: 'none',
                borderRadius: 8,
                background: 'transparent',
                cursor: 'pointer',
                color: 'var(--gray-700)',
                fontSize: 12,
                fontWeight: 600,
                textAlign: 'left',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-50)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: theme.vars['--red'],
                border: '1px solid var(--gray-200)',
                flexShrink: 0,
              }} />
              {theme.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
