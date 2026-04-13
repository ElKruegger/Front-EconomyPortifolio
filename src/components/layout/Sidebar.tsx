import { NavLink } from 'react-router-dom'
import { useAuthStore, useIsContador } from '../../stores/authStore'
import { ProfileType } from '../../types'

interface NavItem { to: string; label: string; end: boolean; icon: React.ReactNode }
interface NavGroup { heading?: string; items: NavItem[] }

const Icons = {
  dashboard: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>),
  entries: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>),
  wallet: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>),
  transactions: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>),
  positions: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>),
  assets: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>),
  clients: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
  logout: (<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>),
}

const FINANCE_NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', end: true, icon: Icons.dashboard },
  { to: '/lancamentos', label: 'Lançamentos', end: false, icon: Icons.entries },
]
const PORTFOLIO_NAV: NavItem[] = [
  { to: '/carteira', label: 'Carteiras', end: false, icon: Icons.wallet },
  { to: '/transacoes', label: 'Transações', end: false, icon: Icons.transactions },
  { to: '/posicoes', label: 'Posições', end: false, icon: Icons.positions },
  { to: '/ativos', label: 'Ativos', end: false, icon: Icons.assets },
]
const CONTADOR_NAV: NavItem = { to: '/clientes', label: 'Clientes', end: false, icon: Icons.clients }

const PROFILE_LABEL: Record<typeof ProfileType[keyof typeof ProfileType], string> = {
  [ProfileType.PessoaFisica]: 'Pessoa Física',
  [ProfileType.Empresa]: 'Empresa',
  [ProfileType.Contador]: 'Contador',
}

function SidebarLink({ item }: { item: NavItem }) {
  return (
    <NavLink to={item.to} end={item.end}>
      {({ isActive }) => (
        <div
          className="flex items-center gap-2.5 py-2 pr-3 text-[13px] font-medium transition-all duration-150 cursor-pointer"
          style={isActive ? {
            paddingLeft: 'calc(0.625rem - 2px)',
            borderLeft: '2px solid var(--ep-gold)',
            borderRadius: '0 6px 6px 0',
            color: 'var(--ep-text)',
            background: 'var(--ep-surface-2)',
          } : {
            paddingLeft: '0.625rem',
            borderLeft: '2px solid transparent',
            borderRadius: '0 6px 6px 0',
            color: 'var(--ep-text-muted)',
            background: 'transparent',
          }}
        >
          <span style={{ color: isActive ? 'var(--ep-gold)' : 'var(--ep-text-faint)', flexShrink: 0 }}>
            {item.icon}
          </span>
          <span>{item.label}</span>
        </div>
      )}
    </NavLink>
  )
}

function NavSection({ group }: { group: NavGroup }) {
  return (
    <div>
      {group.heading && (
        <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-widest select-none"
          style={{ color: 'var(--ep-text-faint)' }}>
          {group.heading}
        </p>
      )}
      <div className="space-y-0.5">
        {group.items.map((item) => <SidebarLink key={item.to} item={item} />)}
      </div>
    </div>
  )
}

export function Sidebar() {
  const { user, logout } = useAuthStore()
  const isContador = useIsContador()
  const profileLabel = user?.profileType !== undefined ? PROFILE_LABEL[user.profileType] : undefined
  const groups: NavGroup[] = [
    { heading: 'Finanças', items: FINANCE_NAV },
    { heading: 'Portfólio', items: PORTFOLIO_NAV },
    ...(isContador ? [{ heading: 'Escritório', items: [CONTADOR_NAV] }] : []),
  ]

  return (
    <aside className="flex h-screen w-56 flex-col flex-shrink-0"
      style={{ background: 'var(--ep-sidebar-bg)', borderRight: '1px solid var(--ep-sidebar-border)' }}>

      <div className="flex h-14 items-center gap-2.5 px-4"
        style={{ borderBottom: '1px solid var(--ep-sidebar-border)' }}>
        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"
          style={{ color: 'var(--ep-gold)' }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <span className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>Economy</span>
          <span className="text-xs font-medium ml-1.5" style={{ color: 'var(--ep-gold)' }}>Portfolio</span>
        </div>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-5 overflow-y-auto">
        {groups.map((group) => (
          <NavSection key={group.heading ?? group.items[0]?.to} group={group} />
        ))}
      </nav>

      <div style={{ height: '1px', background: 'var(--ep-sidebar-border)', margin: '0 12px' }} />

      <div className="p-3">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg transition-colors group cursor-default"
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ep-surface-2)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
            style={{ background: 'var(--ep-gold-dim)', border: '1px solid var(--ep-gold-border)', color: 'var(--ep-gold)' }}>
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate leading-tight" style={{ color: 'var(--ep-text)' }}>
              {user?.name ?? 'Usuário'}
            </p>
            {profileLabel && (
              <p className="text-[11px] truncate leading-tight mt-0.5" style={{ color: 'var(--ep-text-faint)' }}>
                {profileLabel}
              </p>
            )}
          </div>
          <button onClick={logout} title="Sair"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md"
            style={{ color: 'var(--ep-text-faint)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--ep-red)' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--ep-text-faint)' }}>
            {Icons.logout}
          </button>
        </div>
      </div>
    </aside>
  )
}
