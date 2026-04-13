import { useState } from 'react'
import { usePositions, usePositionSummary } from '../../hooks/usePositions'
import { formatCurrency, formatPercent } from '../../lib/utils'
import type { Position } from '../../types'

type Filter = 'ALL' | string

const KNOWN_TYPES = ['STOCK', 'FII', 'BDR', 'CRYPTO', 'ETF', 'FIXED_INCOME']
const TYPE_LABEL: Record<string, string> = {
  STOCK: 'Ações', FII: 'FIIs', BDR: 'BDRs',
  CRYPTO: 'Cripto', ETF: 'ETFs', FIXED_INCOME: 'Renda Fixa',
}

function SummaryCard({ label, value, accentColor }: { label: string; value: string; accentColor: string }) {
  return (
    <div className="ep-card p-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest mb-3"
        style={{ color: 'var(--ep-text-faint)' }}>
        {label}
      </p>
      <p className="text-[1.5rem] font-bold ep-num leading-none" style={{ color: 'var(--ep-text)' }}>
        {value}
      </p>
      <div className="ep-accent-bar mt-3" style={{ background: accentColor }} />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"
        style={{ color: 'var(--ep-text-faint)' }}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
      <p className="text-sm font-medium" style={{ color: 'var(--ep-text-muted)' }}>
        Nenhuma posição encontrada
      </p>
      <p className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
        Registre transações para ver suas posições aqui
      </p>
    </div>
  )
}

export function PositionsPage() {
  const { data: positions = [], isLoading } = usePositions()
  const { data: summary } = usePositionSummary()
  const [filter, setFilter] = useState<Filter>('ALL')

  const presentTypes = ['ALL', ...KNOWN_TYPES.filter((t) =>
    positions.some((p: Position) => p.assetType === t)
  )]

  const filtered: Position[] = filter === 'ALL'
    ? positions
    : positions.filter((p: Position) => p.assetType === filter)

  const totalPnl = summary?.totalProfitLoss ?? 0
  const isPositive = totalPnl >= 0

  return (
    <div className="p-6 space-y-5 max-w-5xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard
          label="Investido"
          value={formatCurrency(summary?.totalInvested ?? 0)}
          accentColor="var(--ep-gold)"
        />
        <SummaryCard
          label="Valor atual"
          value={formatCurrency(summary?.totalCurrentValue ?? 0)}
          accentColor="var(--ep-text-muted)"
        />
        <SummaryCard
          label="Resultado"
          value={`${formatCurrency(totalPnl)} (${formatPercent(summary?.totalProfitLossPercentage ?? 0)})`}
          accentColor={isPositive ? 'var(--ep-green)' : 'var(--ep-red)'}
        />
      </div>

      {/* Table card */}
      <div className="ep-card overflow-hidden">
        {/* Tabs */}
        <div className="ep-tabs px-6">
          {presentTypes.map((key) => (
            <button
              key={key}
              className={`ep-tab${filter === key ? ' active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {key === 'ALL' ? 'Todas' : TYPE_LABEL[key] ?? key}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-5 h-5 rounded-full border-2 animate-spin"
              style={{ borderColor: 'var(--ep-gold)', borderTopColor: 'transparent' }} />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--ep-border)' }}>
                  {['Ativo', 'Qtd.', 'P.M.', 'Preço atual', 'Investido', 'Valor atual', 'P&L'].map((h) => (
                    <th key={h}
                      className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ep-text-faint)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p: Position, i: number) => {
                  const pos = p.profitLoss >= 0
                  return (
                    <tr
                      key={p.id ?? i}
                      style={{ borderBottom: '1px solid var(--ep-border)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ep-surface-2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{
                              background: 'var(--ep-gold-dim)',
                              border: '1px solid var(--ep-gold-border)',
                              color: 'var(--ep-gold)',
                            }}
                          >
                            {p.assetSymbol.slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold ep-num" style={{ color: 'var(--ep-text)' }}>
                              {p.assetSymbol}
                            </p>
                            <p className="text-[11px]" style={{ color: 'var(--ep-text-faint)' }}>
                              {TYPE_LABEL[p.assetType] ?? p.assetType}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {p.quantity}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {formatCurrency(p.averagePrice)}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {formatCurrency(p.assetCurrentPrice)}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text-muted)' }}>
                        {formatCurrency(p.totalInvested)}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {formatCurrency(p.currentValue)}
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="text-sm font-semibold ep-num"
                          style={{ color: pos ? 'var(--ep-green)' : 'var(--ep-red)' }}>
                          {formatCurrency(p.profitLoss)}
                        </p>
                        <p className="text-[11px] ep-num"
                          style={{ color: pos ? 'var(--ep-green)' : 'var(--ep-red)' }}>
                          {formatPercent(p.profitLossPercentage)}
                        </p>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="px-6 py-3" style={{ borderTop: '1px solid var(--ep-border)' }}>
              <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                {filtered.length} {filtered.length === 1 ? 'posição' : 'posições'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
