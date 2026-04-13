import { useState, type FormEvent } from 'react'
import { useWallets, useCreateWallet } from '../../hooks/useWallet'
import { formatCurrency } from '../../lib/utils'

function CreateWalletModal({ onClose }: { onClose: () => void }) {
  const [currency, setCurrency] = useState('')
  const [error, setError] = useState('')
  const createWallet = useCreateWallet()

  const CURRENCIES = [
    { code: 'BRL', name: 'Real Brasileiro' },
    { code: 'USD', name: 'Dólar Americano' },
    { code: 'EUR', name: 'Euro' },
    { code: 'BTC', name: 'Bitcoin' },
    { code: 'ETH', name: 'Ethereum' },
    { code: 'GBP', name: 'Libra Esterlina' },
  ]

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!currency) { setError('Selecione uma moeda.'); return }
    setError('')
    try {
      await createWallet.mutateAsync({ currency })
      onClose()
    } catch {
      setError('Erro ao criar carteira. Tente novamente.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: 'rgba(0,0,0,0.65)' }}
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-sm rounded-2xl shadow-2xl"
        style={{
          background: 'var(--ep-surface)',
          border: '1px solid var(--ep-border-md)',
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid var(--ep-border)' }}
        >
          <h2 className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>
            Nova Carteira
          </h2>
          <button
            onClick={onClose}
            style={{ color: 'var(--ep-text-faint)' }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <p className="text-sm" style={{ color: 'var(--ep-red)' }}>{error}</p>
          )}

          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Moeda
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="ep-select"
            >
              <option value="">Selecione uma moeda...</option>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="ep-btn ep-btn-ghost flex-1"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={createWallet.isPending || !currency}
              className="ep-btn ep-btn-gold flex-1"
            >
              {createWallet.isPending ? 'Criando...' : 'Criar Carteira'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function WalletPage() {
  const { data: wallets, isLoading, error } = useWallets()
  const [showModal, setShowModal] = useState(false)

  const CURRENCY_SYMBOLS: Record<string, string> = {
    BRL: 'R$', USD: '$', EUR: '€', GBP: '£', BTC: '₿', ETH: 'Ξ',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--ep-text)' }}>
            Carteiras
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--ep-text-muted)' }}>
            Saldos por moeda e ativo
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="ep-btn ep-btn-gold text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nova Carteira
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl animate-pulse"
              style={{ background: 'var(--ep-surface)' }}
            />
          ))}
        </div>
      )}

      {/* Erro */}
      {error && (
        <div
          className="rounded-2xl p-4 text-sm"
          style={{
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.20)',
            color: 'var(--ep-red)',
          }}
        >
          Erro ao carregar carteiras. Tente novamente.
        </div>
      )}

      {/* Cards de carteiras */}
      {wallets && wallets.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wallets.map((wallet) => (
            <div
              key={wallet.id}
              className="ep-card p-6 group"
            >
              {/* Header do card */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                  style={{
                    background: 'var(--ep-gold-dim)',
                    border: '1px solid var(--ep-gold-border)',
                    color: 'var(--ep-gold)',
                  }}
                >
                  {CURRENCY_SYMBOLS[wallet.currency] ?? wallet.currency.charAt(0)}
                </div>
                <span className="ep-badge-gold">{wallet.currency}</span>
              </div>

              {/* Saldo */}
              <p className="text-2xl font-bold mb-1" style={{ color: 'var(--ep-text)' }}>
                {formatCurrency(wallet.balance)}
              </p>
              <p className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                Saldo disponível
              </p>

              {/* Rodapé */}
              <div
                className="mt-4 pt-4 flex items-center justify-between"
                style={{ borderTop: '1px solid var(--ep-border)' }}
              >
                <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                  Criada em {new Date(wallet.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !error && (!wallets || wallets.length === 0) && (
        <div
          className="ep-card p-16 flex flex-col items-center text-center"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ background: 'var(--ep-gold-dim)', border: '1px solid var(--ep-gold-border)' }}
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              style={{ color: 'var(--ep-gold)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <p className="text-sm font-medium mb-1" style={{ color: 'var(--ep-text)' }}>
            Nenhuma carteira criada
          </p>
          <p className="text-sm mb-6" style={{ color: 'var(--ep-text-faint)' }}>
            Crie uma carteira para começar a registrar saldos e transações
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="ep-btn ep-btn-gold"
          >
            Criar primeira carteira
          </button>
        </div>
      )}

      {showModal && <CreateWalletModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
