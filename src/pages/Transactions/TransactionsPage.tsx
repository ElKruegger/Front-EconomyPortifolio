import { useState } from 'react'
import { useTransactions, useTransactionSummary } from '../../hooks/useTransactions'
import { formatCurrency, formatDate } from '../../lib/utils'
import type { TransactionType } from '../../types'

type TypeFilter = 'ALL' | TransactionType

const FILTER_TABS: { key: TypeFilter; label: string }[] = [
  { key: 'ALL',        label: 'Todas'     },
  { key: 'BUY',        label: 'Compras'   },
  { key: 'SELL',       label: 'Vendas'    },
  { key: 'DEPOSIT',    label: 'Depósitos' },
  { key: 'CONVERSION', label: 'Conversões'},
]

const TYPE_LABELS: Record<TransactionType, string> = {
  BUY:        'Compra',
  SELL:       'Venda',
  DEPOSIT:    'Depósito',
  CONVERSION: 'Conversão',
}

const TYPE_COLORS: Record<TransactionType, { bg: string; color: string }> = {
  BUY:        { bg: 'rgba(22,128,60,0.10)',  color: 'var(--ep-green)' },
  SELL:       { bg: 'rgba(192,57,43,0.10)',  color: 'var(--ep-red)'   },
  DEPOSIT:    { bg: 'var(--ep-gold-dim)',    color: 'var(--ep-gold)'  },
  CONVERSION: { bg: 'var(--ep-surface-2)',   color: 'var(--ep-text-muted)' },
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
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
      <p className="text-sm font-medium" style={{ color: 'var(--ep-text-muted)' }}>Nenhuma transação encontrada</p>
      <p className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>Registre transações na carteira para vê-las aqui</p>
    </div>
  )
}

export function TransactionsPage() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL')
  const [search, setSearch] = useState('')

  const filters = typeFilter !== 'ALL' ? { type: typeFilter } : undefined
  const { data: transactions = [], isLoading } = useTransactions(filters)
  const { data: summary } = useTransactionSummary()

  const filtered = !search.trim()
    ? transactions
    : transactions.filter((t) =>
        t.assetSymbol?.toLowerCase().includes(search.toLowerCase())
      )

  return (
    <div className="p-6 space-y-5 max-w-5xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard
          label="Total compras"
          value={formatCurrency(summary?.totalBuys ?? 0)}
          accentColor="var(--ep-green)"
        />
        <SummaryCard
          label="Total vendas"
          value={formatCurrency(summary?.totalSells ?? 0)}
          accentColor="var(--ep-red)"
        />
        <SummaryCard
          label="Transações"
          value={String(summary?.transactionCount ?? 0)}
          accentColor="var(--ep-gold)"
        />
      </div>

      {/* Table card */}
      <div className="ep-card overflow-hidden">
        {/* Tabs + search */}
        <div className="flex items-center justify-between px-6"
          style={{ borderBottom: '1px solid var(--ep-border)' }}>
          <div className="ep-tabs" style={{ border: 'none' }}>
            {FILTER_TABS.map(({ key, label }) => (
              <button
                key={key}
                className={`ep-tab${typeFilter === key ? ' active' : ''}`}
                onClick={() => setTypeFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="relative py-3">
            <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
              style={{ color: 'var(--ep-text-faint)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" />
            </svg>
            <input
              type="text"
              placeholder="Buscar ativo…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ep-input pl-8 w-44 text-xs"
              style={{ padding: '0.375rem 0.875rem 0.375rem 2rem' }}
            />
          </div>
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
                  {['Data', 'Ativo', 'Tipo', 'Carteira', 'Qtd.', 'Preço', 'Total'].map((h) => (
                    <th key={h} className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ep-text-faint)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => {
                  const colors = TYPE_COLORS[t.type]
                  return (
                    <tr
                      key={t.id ?? i}
                      style={{ borderBottom: '1px solid var(--ep-border)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ep-surface-2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="px-6 py-3.5 text-xs ep-num" style={{ color: 'var(--ep-text-muted)' }}>
                        {formatDate(t.transactionAt)}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="text-xs font-semibold ep-num" style={{ color: 'var(--ep-text)' }}>
                          {t.assetSymbol ?? '-'}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded"
                          style={{ background: colors.bg, color: colors.color }}>
                          {TYPE_LABELS[t.type]}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                        {t.walletCurrency}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {t.quantity ?? '-'}
                      </td>
                      <td className="px-6 py-3.5 text-sm ep-num" style={{ color: 'var(--ep-text)' }}>
                        {t.price != null ? formatCurrency(t.price) : '-'}
                      </td>
                      <td className="px-6 py-3.5 text-sm font-semibold ep-num" style={{ color: 'var(--ep-text)' }}>
                        {formatCurrency(t.total)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div className="px-6 py-3" style={{ borderTop: '1px solid var(--ep-border)' }}>
              <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                {filtered.length} {filtered.length === 1 ? 'transação' : 'transações'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
