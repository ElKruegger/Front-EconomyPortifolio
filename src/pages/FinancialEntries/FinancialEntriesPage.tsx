import { useState, type FormEvent } from 'react'
import {
  useFinancialEntries,
  useCreateFinancialEntry,
  useUpdateFinancialEntry,
  useDeleteFinancialEntry,
} from '../../hooks/useFinancialEntries'
import { useCategories } from '../../hooks/useCategories'
import { EntryType, CategoryType } from '../../types'
import { formatCurrency, formatDate } from '../../lib/utils'
import type { FinancialEntry, CreateFinancialEntryRequest, FinancialEntryFilters } from '../../types'

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Badge de tipo alinhado ao design system */
function entryBadgeClass(type: typeof EntryType[keyof typeof EntryType]) {
  return type === EntryType.Receita ? 'ep-badge-green' : 'ep-badge-red'
}

const ENTRY_TYPE_OPTIONS = [
  { value: EntryType.Receita, label: 'Receita' },
  { value: EntryType.Despesa, label: 'Despesa' },
] as const

// ── Modal de criação/edição ───────────────────────────────────────────────────

interface EntryFormData {
  description: string
  amount: string
  entryDate: string
  type: typeof EntryType[keyof typeof EntryType]
  categoryId: string
  notes: string
}

const DEFAULT_FORM: EntryFormData = {
  description: '',
  amount: '',
  entryDate: new Date().toISOString().slice(0, 10),
  type: EntryType.Despesa,
  categoryId: '',
  notes: '',
}

interface EntryModalProps {
  entry?: FinancialEntry | null
  onClose: () => void
}

function EntryModal({ entry, onClose }: EntryModalProps) {
  const isEdit = !!entry
  const [form, setForm] = useState<EntryFormData>(
    entry
      ? {
          description: entry.description,
          amount: String(entry.amount),
          entryDate: entry.entryDate.slice(0, 10),
          type: entry.type,
          categoryId: entry.categoryId,
          notes: entry.notes ?? '',
        }
      : DEFAULT_FORM,
  )
  const [error, setError] = useState('')

  const { data: categories = [] } = useCategories(
    form.type === EntryType.Receita ? CategoryType.Receita : CategoryType.Despesa,
  )
  const createEntry = useCreateFinancialEntry()
  const updateEntry = useUpdateFinancialEntry()
  const isSubmitting = createEntry.isPending || updateEntry.isPending

  function set<K extends keyof EntryFormData>(key: K, val: EntryFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: val }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const amount = parseFloat(form.amount.replace(',', '.'))
    if (isNaN(amount) || amount <= 0) {
      setError('Informe um valor válido maior que zero.')
      return
    }
    if (!form.categoryId) {
      setError('Selecione uma categoria.')
      return
    }

    const payload: CreateFinancialEntryRequest = {
      description: form.description,
      amount,
      entryDate: form.entryDate,
      type: form.type,
      categoryId: form.categoryId,
      notes: form.notes || undefined,
    }

    try {
      if (isEdit && entry) {
        await updateEntry.mutateAsync({ id: entry.id, payload })
      } else {
        await createEntry.mutateAsync(payload)
      }
      onClose()
    } catch {
      setError('Erro ao salvar. Tente novamente.')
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
            {isEdit ? 'Editar Lançamento' : 'Novo Lançamento'}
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

          {/* Tipo de lançamento */}
          <div>
            <label
              className="block text-xs font-medium mb-2 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Tipo
            </label>
            <div className="flex gap-2">
              {ENTRY_TYPE_OPTIONS.map((opt) => {
                const isReceita = opt.value === EntryType.Receita
                const isSelected = form.type === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => { set('type', opt.value); set('categoryId', '') }}
                    className="flex-1 py-2 rounded-xl text-sm font-medium transition-all"
                    style={
                      isSelected
                        ? isReceita
                          ? {
                              color: 'var(--ep-green)',
                              background: 'rgba(34,197,94,0.10)',
                              border: '1px solid rgba(34,197,94,0.25)',
                            }
                          : {
                              color: 'var(--ep-red)',
                              background: 'rgba(239,68,68,0.10)',
                              border: '1px solid rgba(239,68,68,0.25)',
                            }
                        : {
                            color: 'var(--ep-text-faint)',
                            background: 'var(--ep-surface-2)',
                            border: '1px solid var(--ep-border-md)',
                          }
                    }
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Descrição
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required
              maxLength={200}
              placeholder="Ex: Salário, Aluguel..."
              className="ep-input"
            />
          </div>

          {/* Valor e Data */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
                style={{ color: 'var(--ep-text-muted)' }}
              >
                Valor (R$)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
                required
                placeholder="0,00"
                className="ep-input ep-num"
              />
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
                style={{ color: 'var(--ep-text-muted)' }}
              >
                Data
              </label>
              <input
                type="date"
                value={form.entryDate}
                onChange={(e) => set('entryDate', e.target.value)}
                required
                className="ep-input"
              />
            </div>
          </div>

          {/* Categoria */}
          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Categoria
            </label>
            <select
              value={form.categoryId}
              onChange={(e) => set('categoryId', e.target.value)}
              required
              className="ep-select"
            >
              <option value="">Selecione...</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Observações */}
          <div>
            <label
              className="block text-xs font-medium mb-1.5 uppercase tracking-wider"
              style={{ color: 'var(--ep-text-muted)' }}
            >
              Observações (opcional)
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              rows={2}
              placeholder="Alguma nota adicional..."
              className="ep-input resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="ep-btn ep-btn-ghost flex-1">
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ep-btn ep-btn-gold flex-1"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>Salvando...</span>
                </>
              ) : (
                <span>{isEdit ? 'Salvar' : 'Criar'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Modal de confirmação de exclusão ─────────────────────────────────────────

interface DeleteModalProps {
  entry: FinancialEntry
  onClose: () => void
}

function DeleteModal({ entry, onClose }: DeleteModalProps) {
  const deleteEntry = useDeleteFinancialEntry()

  async function handleDelete() {
    try {
      await deleteEntry.mutateAsync(entry.id)
      onClose()
    } catch {
      // erro silencioso — pode ser expandido
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="ep-overlay absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-sm ep-modal ep-fade-in p-6 text-center">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: 'rgba(239,68,68,0.10)', border: '1px solid rgba(239,68,68,0.20)' }}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
            style={{ color: 'var(--ep-red)' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="text-sm font-semibold mb-1" style={{ color: 'var(--ep-text)' }}>
          Excluir lançamento?
        </h3>
        <p className="text-xs mb-5" style={{ color: 'var(--ep-text-muted)' }}>
          "<span style={{ color: 'var(--ep-text)' }}>{entry.description}</span>" será removido
          permanentemente.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="ep-btn ep-btn-ghost flex-1">
            Cancelar
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteEntry.isPending}
            className="ep-btn ep-btn-danger flex-1"
          >
            {deleteEntry.isPending ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Linha da tabela ───────────────────────────────────────────────────────────

interface EntryRowProps {
  entry: FinancialEntry
  onEdit: (e: FinancialEntry) => void
  onDelete: (e: FinancialEntry) => void
}

function EntryRow({ entry, onEdit, onDelete }: EntryRowProps) {
  return (
    <tr
      className="transition-colors group"
      style={{ borderBottom: '1px solid var(--ep-border)' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ep-surface-2)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Indicador de tipo */}
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{
              background: entry.type === EntryType.Receita
                ? 'var(--ep-green)'
                : 'var(--ep-red)',
            }}
          />
          <div>
            <p className="text-sm font-medium leading-tight" style={{ color: 'var(--ep-text)' }}>
              {entry.description}
            </p>
            {entry.notes && (
              <p
                className="text-xs truncate max-w-[180px] mt-0.5"
                style={{ color: 'var(--ep-text-faint)' }}
              >
                {entry.notes}
              </p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className={entryBadgeClass(entry.type)}>
          {entry.type === EntryType.Receita ? 'Receita' : 'Despesa'}
        </span>
      </td>
      <td className="px-4 py-3 text-xs" style={{ color: 'var(--ep-text-muted)' }}>
        {entry.categoryName ?? '—'}
      </td>
      <td className="px-4 py-3 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
        {formatDate(entry.entryDate)}
      </td>
      <td className="px-4 py-3 text-right">
        <span
          className="text-sm font-semibold ep-num"
          style={{
            color: entry.type === EntryType.Receita
              ? 'var(--ep-green)'
              : 'var(--ep-red)',
          }}
        >
          {entry.type === EntryType.Receita ? '+' : '−'}
          {formatCurrency(entry.amount)}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(entry)}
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
            onClick={() => onDelete(entry)}
            title="Excluir"
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: 'var(--ep-text-faint)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--ep-red)'
              e.currentTarget.style.background = 'rgba(239,68,68,0.10)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--ep-text-faint)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  )
}

// ── Página principal ──────────────────────────────────────────────────────────

export function FinancialEntriesPage() {
  const [filters, setFilters]       = useState<FinancialEntryFilters>({})
  const [search, setSearch]         = useState('')
  const [showModal, setShowModal]   = useState(false)
  const [editEntry, setEditEntry]   = useState<FinancialEntry | null>(null)
  const [deleteEntry, setDeleteEntry] = useState<FinancialEntry | null>(null)

  const { data: entries = [], isLoading } = useFinancialEntries(filters)
  const { data: allCategories = [] }      = useCategories()

  const filtered = search.trim()
    ? entries.filter((e) => e.description.toLowerCase().includes(search.toLowerCase()))
    : entries

  function applyFilter(key: keyof FinancialEntryFilters, value: string) {
    setFilters((prev) => ({ ...prev, [key]: value || undefined }))
  }

  function clearFilters() {
    setFilters({})
    setSearch('')
  }

  const hasFilters = Object.keys(filters).some(
    (k) => filters[k as keyof FinancialEntryFilters] !== undefined,
  )

  const totalReceitas = filtered
    .filter((e) => e.type === EntryType.Receita)
    .reduce((sum, e) => sum + e.amount, 0)
  const totalDespesas = filtered
    .filter((e) => e.type === EntryType.Despesa)
    .reduce((sum, e) => sum + e.amount, 0)
  const saldo = totalReceitas - totalDespesas

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--ep-text)' }}>Lançamentos</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--ep-text-muted)' }}>
            Receitas e despesas registradas
          </p>
        </div>
        <button
          onClick={() => { setEditEntry(null); setShowModal(true) }}
          className="ep-btn ep-btn-gold text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Novo Lançamento
        </button>
      </div>

      {/* KPIs rápidos */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Receitas',  value: totalReceitas, color: 'var(--ep-green)' },
          { label: 'Despesas',  value: totalDespesas, color: 'var(--ep-red)'   },
          {
            label: 'Saldo',
            value: saldo,
            color: saldo >= 0 ? 'var(--ep-gold)' : 'var(--ep-red)',
          },
        ].map((kpi) => (
          <div key={kpi.label} className="ep-card p-4">
            <p
              className="text-xs uppercase tracking-wider mb-1.5"
              style={{ color: 'var(--ep-text-faint)' }}
            >
              {kpi.label}
            </p>
            <p className="text-lg font-bold ep-num" style={{ color: kpi.color }}>
              {formatCurrency(kpi.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="ep-card p-4">
        <div className="flex flex-wrap gap-3">
          {/* Busca */}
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
              placeholder="Buscar por descrição..."
              className="ep-input pl-9"
            />
          </div>

          {/* Tipo */}
          <select
            value={filters.type ?? ''}
            onChange={(e) => applyFilter('type', e.target.value)}
            className="ep-select"
            style={{ width: 'auto' }}
          >
            <option value="">Todos os tipos</option>
            <option value={EntryType.Receita}>Receita</option>
            <option value={EntryType.Despesa}>Despesa</option>
          </select>

          {/* Categoria */}
          <select
            value={filters.categoryId ?? ''}
            onChange={(e) => applyFilter('categoryId', e.target.value)}
            className="ep-select"
            style={{ width: 'auto' }}
          >
            <option value="">Todas as categorias</option>
            {allCategories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          {/* Data início */}
          <input
            type="date"
            value={filters.fromDate ?? ''}
            onChange={(e) => applyFilter('fromDate', e.target.value)}
            className="ep-input"
            style={{ width: 'auto' }}
          />

          {/* Data fim */}
          <input
            type="date"
            value={filters.toDate ?? ''}
            onChange={(e) => applyFilter('toDate', e.target.value)}
            className="ep-input"
            style={{ width: 'auto' }}
          />

          {(hasFilters || search) && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-colors"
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Tabela */}
      <div className="ep-card overflow-hidden">
        {isLoading ? (
          <div className="py-14 flex flex-col items-center gap-3" style={{ color: 'var(--ep-text-faint)' }}>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span className="text-sm">Carregando lançamentos...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-14 flex flex-col items-center gap-3" style={{ color: 'var(--ep-text-faint)' }}>
            <svg className="w-10 h-10 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-sm">Nenhum lançamento encontrado</span>
            {(hasFilters || search) && (
              <button
                onClick={clearFilters}
                className="text-xs transition-colors"
                style={{ color: 'var(--ep-gold)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ep-gold-light)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ep-gold)')}
              >
                Limpar filtros
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--ep-border)' }}>
                  {['Descrição', 'Tipo', 'Categoria', 'Data', 'Valor', ''].map((h, i) => (
                    <th
                      key={i}
                      className={`py-3.5 text-xs font-semibold uppercase tracking-wider ${
                        i === 4 ? 'px-4 text-right' : i === 5 ? 'px-4 w-20' : 'px-4 text-left'
                      }`}
                      style={{ color: 'var(--ep-text-faint)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <EntryRow
                    key={entry.id}
                    entry={entry}
                    onEdit={(e) => { setEditEntry(e); setShowModal(true) }}
                    onDelete={(e) => setDeleteEntry(e)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <div
            className="px-4 py-3"
            style={{ borderTop: '1px solid var(--ep-border)' }}
          >
            <span className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
              {filtered.length} {filtered.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>
        )}
      </div>

      {/* Modais */}
      {showModal && (
        <EntryModal
          entry={editEntry}
          onClose={() => { setShowModal(false); setEditEntry(null) }}
        />
      )}
      {deleteEntry && (
        <DeleteModal
          entry={deleteEntry}
          onClose={() => setDeleteEntry(null)}
        />
      )}
    </div>
  )
}
