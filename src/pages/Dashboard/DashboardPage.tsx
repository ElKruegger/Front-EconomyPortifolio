import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { useAuthStore } from '../../stores/authStore'
import { useFinancialSummary } from '../../hooks/useFinancialEntries'
import { formatCurrency } from '../../lib/utils'
import type { CategorySummary, MonthlyFinancial } from '../../types'
import { Link } from 'react-router-dom'

const PIE_COLORS = ['#B8922A', '#8B7355', '#6B5A40', '#C9A53A', '#A0845C', '#786248', '#D4B87A']

interface StatCardProps {
  label: string; value: string; sub?: string
  accentColor: string; icon: React.ReactNode; isLoading?: boolean
}

function StatCard({ label, value, sub, accentColor, icon, isLoading }: StatCardProps) {
  return (
    <div className="ep-card p-5">
      <div className="flex items-start justify-between mb-1">
        <span className="text-[11px] font-medium uppercase tracking-wider"
          style={{ color: 'var(--ep-text-faint)', letterSpacing: '0.06em' }}>
          {label}
        </span>
        <span style={{ color: 'var(--ep-text-faint)', marginTop: '-1px' }}>{icon}</span>
      </div>
      {isLoading ? (
        <div className="ep-skeleton h-8 w-32 mt-3 mb-1" />
      ) : (
        <p className="text-[1.625rem] font-bold leading-none mt-3 ep-num" style={{ color: 'var(--ep-text)' }}>
          {value}
        </p>
      )}
      <div className="ep-accent-bar" style={{ background: accentColor }} />
      {sub && !isLoading && (
        <p className="text-xs mt-2" style={{ color: 'var(--ep-text-faint)' }}>{sub}</p>
      )}
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl px-4 py-3 text-sm"
      style={{ background: 'var(--ep-surface)', border: '1px solid var(--ep-border-md)', boxShadow: 'var(--ep-shadow-lg)' }}>
      <p className="mb-2 text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--ep-text-faint)' }}>{label}</p>
      {payload.map((p: { name: string; value: number; color: string }, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">{p.name}: {formatCurrency(p.value)}</p>
      ))}
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="rounded-xl px-4 py-3 text-sm"
      style={{ background: 'var(--ep-surface)', border: '1px solid var(--ep-border-md)', boxShadow: 'var(--ep-shadow-lg)' }}>
      <p className="font-medium" style={{ color: 'var(--ep-text)' }}>{d.name}</p>
      <p style={{ color: 'var(--ep-text-muted)' }}>{formatCurrency(d.value)}</p>
    </div>
  )
}

export function DashboardPage() {
  const { user } = useAuthStore()
  const { data: summary, isLoading } = useFinancialSummary()
  const saldo = (summary?.totalReceitas ?? 0) - (summary?.totalDespesas ?? 0)
  const saldoPositivo = saldo >= 0
  const monthlyData: MonthlyFinancial[] = summary?.historicoMensal ?? []
  const categoryData: CategorySummary[] = (summary?.porCategoria ?? []).filter((c) => c.total > 0).slice(0, 6)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--ep-text)' }}>
            Olá, {user?.name?.split(' ')[0] ?? 'Usuário'}
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--ep-text-muted)' }}>
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <Link to="/lancamentos" className="ep-btn ep-btn-gold text-sm">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Novo Lançamento
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Receitas" value={formatCurrency(summary?.totalReceitas ?? 0)}
          sub={`${summary?.quantidadeReceitas ?? 0} lançamentos`}
          accentColor="var(--ep-green)" isLoading={isLoading}
          icon={<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" /></svg>} />
        <StatCard label="Despesas" value={formatCurrency(summary?.totalDespesas ?? 0)}
          sub={`${summary?.quantidadeDespesas ?? 0} lançamentos`}
          accentColor="var(--ep-red)" isLoading={isLoading}
          icon={<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" /></svg>} />
        <StatCard label="Saldo" value={formatCurrency(saldo)}
          sub={saldoPositivo ? 'Resultado positivo' : 'Resultado negativo'}
          accentColor={isLoading ? 'var(--ep-border)' : saldoPositivo ? 'var(--ep-gold)' : 'var(--ep-red)'}
          isLoading={isLoading}
          icon={<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
        <StatCard label="Lançamentos"
          value={String((summary?.quantidadeReceitas ?? 0) + (summary?.quantidadeDespesas ?? 0))}
          sub="Total do período" accentColor="var(--ep-text-faint)" isLoading={isLoading}
          icon={<svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 ep-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>Fluxo Mensal</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--ep-text-faint)' }}>Receitas e despesas por mês</p>
            </div>
            <div className="flex gap-4 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm inline-block" style={{ background: 'var(--ep-green)' }} /> Receitas
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm inline-block" style={{ background: 'var(--ep-red)' }} /> Despesas
              </span>
            </div>
          </div>
          {isLoading ? (
            <div className="h-52 flex items-end justify-center gap-1.5 pb-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="ep-skeleton w-8" style={{ height: `${35 + i * 12}%` }} />
              ))}
            </div>
          ) : monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 4, bottom: 0 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--ep-border)" />
                <XAxis dataKey="label" tick={{ fill: 'var(--ep-text-faint)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--ep-text-faint)', fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<BarTooltip />} cursor={{ fill: 'var(--ep-gold-dim)' }} />
                <Bar dataKey="totalReceitas" name="Receitas" fill="var(--ep-green)" radius={[3, 3, 0, 0]} maxBarSize={28} />
                <Bar dataKey="totalDespesas" name="Despesas" fill="var(--ep-red)" radius={[3, 3, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex flex-col items-center justify-center gap-2" style={{ color: 'var(--ep-text-faint)' }}>
              <svg className="w-10 h-10 opacity-25" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="text-sm">Nenhum dado disponível</span>
              <Link to="/lancamentos" className="text-xs" style={{ color: 'var(--ep-gold)' }}>
                Registrar primeiro lançamento →
              </Link>
            </div>
          )}
        </div>

        <div className="ep-card p-6">
          <div className="mb-4">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>Por Categoria</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--ep-text-faint)' }}>Distribuição dos lançamentos</p>
          </div>
          {isLoading ? (
            <div className="h-48 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 animate-spin"
                style={{ borderColor: 'var(--ep-surface-2)', borderTopColor: 'var(--ep-gold)' }} />
            </div>
          ) : categoryData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={170}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={78}
                    dataKey="total" nameKey="categoryName" paddingAngle={2}>
                    {categoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2 overflow-y-auto max-h-32">
                {categoryData.map((c, i) => (
                  <div key={c.categoryId} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="truncate" style={{ color: 'var(--ep-text-muted)' }}>{c.categoryName}</span>
                    </div>
                    <span className="ml-2 flex-shrink-0 ep-num" style={{ color: 'var(--ep-text-faint)' }}>
                      {formatCurrency(c.total)}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-48 flex flex-col items-center justify-center gap-2" style={{ color: 'var(--ep-text-faint)' }}>
              <svg className="w-10 h-10 opacity-25" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              </svg>
              <span className="text-sm">Sem categorias</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/carteira', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', title: 'Carteiras', sub: 'Gerencie saldos por moeda' },
          { to: '/posicoes', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', title: 'Posições', sub: 'Acompanhe seu portfólio' },
          { to: '/transacoes', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4', title: 'Transações', sub: 'Histórico de movimentações' },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="ep-card p-4 flex items-center gap-3.5 group" style={{ textDecoration: 'none' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--ep-surface-2)', color: 'var(--ep-text-faint)' }}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium" style={{ color: 'var(--ep-text)' }}>{item.title}</p>
              <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--ep-text-faint)' }}>{item.sub}</p>
            </div>
            <svg className="w-3.5 h-3.5 ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--ep-gold)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  )
}
