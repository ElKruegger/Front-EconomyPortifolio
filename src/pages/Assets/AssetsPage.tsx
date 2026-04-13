import { useState } from 'react'
import { useAssets } from '../../hooks/useAssets'
import { formatCurrency } from '../../lib/utils'

const ASSET_TYPE_LABEL: Record<string, string> = {
  STOCK: 'Ação',
  CRYPTO: 'Cripto',
  FIXED_INCOME: 'Renda Fixa',
  ETF: 'ETF',
  FII: 'FII',
}

export function AssetsPage() {
  const { data: assets, isLoading, error } = useAssets()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')

  const types = ['ALL', ...new Set((assets ?? []).map((a) => a.type))]

  const filtered = (assets ?? []).filter((a) => {
    const matchType = typeFilter === 'ALL' || a.type === typeFilter
    const matchSearch =
      !search.trim() ||
      a.symbol.toLowerCase().includes(search.toLowerCase()) ||
      a.name.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold" style={{ color: 'var(--ep-text)' }}>Ativos</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--ep-text-muted)' }}>
          Explore ativos disponíveis para investimento
        </p>
      </div>

      {/* Busca */}
      <div className="relative max-w-sm">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
          style={{ color: 'var(--ep-text-faint)' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por símbolo ou nome..."
          className="ep-input pl-9"
        />
      </div>

      {/* Tabela com tab filters internos */}
      <div className="ep-card overflow-hidden">
        {/* Tab filters */}
        <div className="ep-tabs px-6">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`ep-tab ${typeFilter === t ? 'active' : ''}`}
            >
              {t === 'ALL' ? 'Todos' : ASSET_TYPE_LABEL[t] ?? t}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="p-8 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="ep-skeleton h-12" />
            ))}
          </div>
        ) : error ? (
          <div
            className="m-6 p-4 text-sm rounded-xl"
            style={{
              background: 'rgba(192,57,43,0.08)',
              border: '1px solid rgba(192,57,43,0.20)',
              color: 'var(--ep-red)',
            }}
          >
            Erro ao carregar ativos. Tente novamente.
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center" style={{ color: 'var(--ep-text-faint)' }}>
            <svg className="w-10 h-10 opacity-25 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm">Nenhum ativo encontrado</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--ep-border)' }}>
                  {['Símbolo', 'Nome', 'Tipo', 'Moeda', 'Preço Atual'].map((h, i) => (
                    <th
                      key={h}
                      className={`py-3.5 text-[11px] font-semibold uppercase tracking-wider ${
                        i === 0 ? 'px-6 text-left' : i === 4 ? 'px-6 text-right' : 'px-4 text-left'
                      }`}
                      style={{ color: 'var(--ep-text-faint)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset, idx) => (
                  <tr
                    key={asset.id}
                    className="transition-colors"
                    style={{ borderTop: idx > 0 ? '1px solid var(--ep-border)' : undefined }}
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
                          {asset.symbol.slice(0, 2)}
                        </div>
                        <span className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>
                          {asset.symbol}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm" style={{ color: 'var(--ep-text-muted)' }}>
                      {asset.name}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className="text-[11px] px-2 py-0.5 rounded-full"
                        style={{
                          background: 'var(--ep-surface-2)',
                          color: 'var(--ep-text-muted)',
                          border: '1px solid var(--ep-border-md)',
                        }}
                      >
                        {ASSET_TYPE_LABEL[asset.type] ?? asset.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm" style={{ color: 'var(--ep-text-faint)' }}>
                      {asset.currency}
                    </td>
                    <td className="px-6 py-3.5 text-right text-sm font-semibold ep-num" style={{ color: 'var(--ep-text)' }}>
                      {formatCurrency(asset.currentPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="px-6 py-3" style={{ borderTop: '1px solid var(--ep-border)' }}>
              <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                {filtered.length} {filtered.length === 1 ? 'ativo' : 'ativos'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
