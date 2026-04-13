import { useState, type FormEvent } from 'react'
import {
  useClients,
  useCreateClient,
  useUpdateClient,
  useArchiveClient,
} from '../../hooks/useClients'
import type { Client, CreateClientRequest, UpdateClientRequest } from '../../types'

// ── Modal de criação/edição ───────────────────────────────────────────────────

interface ClientFormData {
  name: string
  email: string
  phone: string
  document: string
  notes: string
}

const DEFAULT_FORM: ClientFormData = {
  name: '',
  email: '',
  phone: '',
  document: '',
  notes: '',
}

interface ClientModalProps {
  client?: Client | null
  onClose: () => void
}

function ClientModal({ client, onClose }: ClientModalProps) {
  const isEdit = !!client
  const [form, setForm] = useState<ClientFormData>(
    client
      ? {
          name: client.name,
          email: client.email ?? '',
          phone: client.phone ?? '',
          document: client.document ?? '',
          notes: client.notes ?? '',
        }
      : DEFAULT_FORM,
  )
  const [error, setError] = useState('')

  const createClient = useCreateClient()
  const updateClient = useUpdateClient()
  const isSubmitting = createClient.isPending || updateClient.isPending

  function set<K extends keyof ClientFormData>(key: K, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      if (isEdit && client) {
        const payload: UpdateClientRequest = {
          name: form.name,
          email: form.email || undefined,
          phone: form.phone || undefined,
          document: form.document || undefined,
          notes: form.notes || undefined,
        }
        await updateClient.mutateAsync({ id: client.id, payload })
      } else {
        const payload: CreateClientRequest = {
          name: form.name,
          email: form.email || undefined,
          phone: form.phone || undefined,
          document: form.document || undefined,
          notes: form.notes || undefined,
        }
        await createClient.mutateAsync(payload)
      }
      onClose()
    } catch {
      setError('Erro ao salvar cliente. Tente novamente.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="ep-overlay absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md ep-modal ep-fade-in">
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid var(--ep-border)' }}
        >
          <h2 className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>
            {isEdit ? 'Editar Cliente' : 'Novo Cliente'}
          </h2>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
            style={{ color: 'var(--ep-text-faint)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--ep-text)'
              e.currentTarget.style.background = 'var(--ep-surface-2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--ep-text-faint)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <div
              className="flex items-start gap-2 rounded-xl p-3 text-sm"
              style={{
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.20)',
                color: 'var(--ep-red)',
              }}
            >
              <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Nome *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              required
              maxLength={200}
              placeholder="Nome do cliente ou empresa"
              className="ep-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
                style={{ color: 'var(--ep-text-muted)' }}
              >
                E-mail
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder="cliente@email.com"
                className="ep-input"
              />
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
                style={{ color: 'var(--ep-text-muted)' }}
              >
                Telefone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
                placeholder="(11) 99999-9999"
                className="ep-input"
              />
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              CPF / CNPJ
            </label>
            <input
              type="text"
              value={form.document}
              onChange={(e) => set('document', e.target.value)}
              placeholder="000.000.000-00"
              className="ep-input"
            />
          </div>

          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Observações
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              rows={2}
              placeholder="Anotações sobre o cliente..."
              className="ep-input resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="ep-btn ep-btn-ghost flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting} className="ep-btn ep-btn-gold flex-1">
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>Salvando...</span>
                </>
              ) : (
                <span>{isEdit ? 'Salvar' : 'Criar Cliente'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Modal de confirmação de arquivamento ──────────────────────────────────────

interface ArchiveModalProps {
  client: Client
  onClose: () => void
}

function ArchiveModal({ client, onClose }: ArchiveModalProps) {
  const archiveClient = useArchiveClient()

  async function handleArchive() {
    try {
      await archiveClient.mutateAsync(client.id)
      onClose()
    } catch {
      // silencioso por ora
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="ep-overlay absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-sm ep-modal ep-fade-in p-6 text-center">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--ep-gold-dim)', border: '1px solid var(--ep-gold-border)' }}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
            style={{ color: 'var(--ep-gold)' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
        </div>
        <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--ep-text)' }}>
          Arquivar cliente?
        </h3>
        <p className="text-xs mb-5" style={{ color: 'var(--ep-text-muted)' }}>
          "<span style={{ color: 'var(--ep-text)' }}>{client.name}</span>" será arquivado.
          Os lançamentos serão preservados.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="ep-btn ep-btn-ghost flex-1">
            Cancelar
          </button>
          <button
            onClick={handleArchive}
            disabled={archiveClient.isPending}
            className="ep-btn ep-btn-gold flex-1"
          >
            {archiveClient.isPending ? 'Arquivando...' : 'Arquivar'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Card de cliente ───────────────────────────────────────────────────────────

interface ClientCardProps {
  client: Client
  onEdit: (c: Client) => void
  onArchive: (c: Client) => void
}

function ClientCard({ client, onEdit, onArchive }: ClientCardProps) {
  const initials = client.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  return (
    <div
      className="ep-card p-5 group"
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--ep-gold-border)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--ep-border)')}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{
            background: 'var(--ep-gold-dim)',
            border: '1px solid var(--ep-gold-border)',
            color: 'var(--ep-gold)',
          }}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--ep-text)' }}>
              {client.name}
            </p>
            {/* Ações */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={() => onEdit(client)}
                title="Editar"
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--ep-text-faint)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--ep-gold)'
                  e.currentTarget.style.background = 'var(--ep-gold-dim)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ep-text-faint)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onArchive(client)}
                title="Arquivar"
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--ep-text-faint)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--ep-text-muted)'
                  e.currentTarget.style.background = 'var(--ep-surface-2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ep-text-faint)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            {client.email && (
              <p className="text-xs flex items-center gap-1.5 truncate" style={{ color: 'var(--ep-text-faint)' }}>
                <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {client.email}
              </p>
            )}
            {client.phone && (
              <p className="text-xs flex items-center gap-1.5" style={{ color: 'var(--ep-text-faint)' }}>
                <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {client.phone}
              </p>
            )}
            {client.document && (
              <p className="text-xs flex items-center gap-1.5" style={{ color: 'var(--ep-text-faint)' }}>
                <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" />
                </svg>
                {client.document}
              </p>
            )}
          </div>

          {client.totalLancamentos !== undefined && client.totalLancamentos > 0 && (
            <div
              className="mt-3 pt-3 flex items-center gap-1.5"
              style={{ borderTop: '1px solid var(--ep-border)' }}
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                style={{ color: 'var(--ep-text-faint)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                {client.totalLancamentos}{' '}
                {client.totalLancamentos === 1 ? 'lançamento' : 'lançamentos'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Página principal ──────────────────────────────────────────────────────────

export function ClientsPage() {
  const [onlyActive, setOnlyActive]       = useState(true)
  const [search, setSearch]               = useState('')
  const [showModal, setShowModal]         = useState(false)
  const [editClient, setEditClient]       = useState<Client | null>(null)
  const [archiveClient, setArchiveClient] = useState<Client | null>(null)

  const { data: clients = [], isLoading } = useClients(onlyActive)

  const filtered = search.trim()
    ? clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    : clients

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--ep-text)' }}>Clientes</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--ep-text-muted)' }}>
            Gerencie os clientes da sua carteira
          </p>
        </div>
        <button
          onClick={() => { setEditClient(null); setShowModal(true) }}
          className="ep-btn ep-btn-gold text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Novo Cliente
        </button>
      </div>

      {/* Barra de filtros */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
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
            placeholder="Buscar cliente..."
            className="ep-input pl-9"
          />
        </div>

        <div
          className="flex rounded-xl p-1"
          style={{ background: 'var(--ep-surface)', border: '1px solid var(--ep-border-md)' }}
        >
          {[
            { key: true,  label: 'Ativos' },
            { key: false, label: 'Todos'  },
          ].map(({ key, label }) => (
            <button
              key={String(key)}
              onClick={() => setOnlyActive(key)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg transition-all"
              style={
                onlyActive === key
                  ? { background: 'var(--ep-gold)', color: '#0A0F1C' }
                  : { color: 'var(--ep-text-faint)' }
              }
            >
              {label}
            </button>
          ))}
        </div>

        <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
          {filtered.length} {filtered.length === 1 ? 'cliente' : 'clientes'}
        </span>
      </div>

      {/* Grid de clientes */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl p-5"
              style={{ background: 'var(--ep-surface)', border: '1px solid var(--ep-border)' }}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl ep-skeleton" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-3 ep-skeleton rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="py-16 flex flex-col items-center gap-3"
          style={{ color: 'var(--ep-text-faint)' }}
        >
          <svg className="w-12 h-12 opacity-25" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm font-medium">
            {search
              ? 'Nenhum cliente encontrado'
              : onlyActive
              ? 'Nenhum cliente ativo ainda'
              : 'Nenhum cliente cadastrado'}
          </span>
          {!search && (
            <button
              onClick={() => { setEditClient(null); setShowModal(true) }}
              className="text-xs transition-colors"
              style={{ color: 'var(--ep-gold)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ep-gold-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ep-gold)')}
            >
              + Adicionar primeiro cliente
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={(c) => { setEditClient(c); setShowModal(true) }}
              onArchive={(c) => setArchiveClient(c)}
            />
          ))}
        </div>
      )}

      {showModal && (
        <ClientModal
          client={editClient}
          onClose={() => { setShowModal(false); setEditClient(null) }}
        />
      )}
      {archiveClient && (
        <ArchiveModal
          client={archiveClient}
          onClose={() => setArchiveClient(null)}
        />
      )}
    </div>
  )
}
