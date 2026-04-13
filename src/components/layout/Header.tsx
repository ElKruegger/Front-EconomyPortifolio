import { useLocation } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { useAppStore } from '../../stores/appStore'

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/lancamentos': 'Lançamentos',
  '/carteira': 'Carteiras',
  '/transacoes': 'Transações',
  '/posicoes': 'Posições',
  '/ativos': 'Ativos',
  '/clientes': 'Clientes',
}

function SunIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="4" strokeWidth={2} strokeLinecap="round" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
    </svg>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const { user } = useAuthStore()
  const { theme, toggleTheme } = useAppStore()

  const title = PAGE_TITLES[pathname] ?? 'Economy Portfolio'
  const isDark = theme === 'dark'

  return (
    <header
      className="flex h-14 items-center justify-between px-6 flex-shrink-0"
      style={{
        background: 'var(--ep-surface)',
        borderBottom: '1px solid var(--ep-border)',
      }}
    >
      <div>
        <h2 className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-2">
        {user?.planType === 1 && (
          <span className="ep-badge-gold">PRO</span>
        )}

        <button
          onClick={toggleTheme}
          title={isDark ? 'Modo claro' : 'Modo escuro'}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{ color: 'var(--ep-text-faint)' }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.color = 'var(--ep-text)'
            el.style.background = 'var(--ep-surface-2)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.color = 'var(--ep-text-faint)'
            el.style.background = 'transparent'
          }}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>

        <button
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{ color: 'var(--ep-text-faint)' }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.color = 'var(--ep-text)'
            el.style.background = 'var(--ep-surface-2)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLButtonElement
            el.style.color = 'var(--ep-text-faint)'
            el.style.background = 'transparent'
          }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>
    </header>
  )
}
