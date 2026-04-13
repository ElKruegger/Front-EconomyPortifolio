// ─── Enums ───────────────────────────────────────────────────────────────────

/** 0=Receita | 1=Despesa */
export const EntryType = {
  Receita: 0,
  Despesa: 1,
} as const
export type EntryType = (typeof EntryType)[keyof typeof EntryType]

// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface FinancialEntry {
  id: string
  clientId?: string
  clientName?: string
  categoryId: string
  categoryName: string
  categoryIcon?: string
  categoryColor?: string
  type: EntryType
  amount: number
  description: string
  entryDate: string
  isRecurring: boolean
  recurrenceInterval?: string
  notes?: string
  createdAt: string
  updatedAt?: string
}

export interface CreateFinancialEntryRequest {
  clientId?: string
  categoryId: string
  type: EntryType
  amount: number
  description: string
  entryDate?: string
  isRecurring?: boolean
  recurrenceInterval?: string
  notes?: string
}

export interface UpdateFinancialEntryRequest {
  categoryId?: string
  amount?: number
  description?: string
  entryDate?: string
  isRecurring?: boolean
  recurrenceInterval?: string
  notes?: string
}

export interface FinancialEntryFilters {
  type?: EntryType
  categoryId?: string
  clientId?: string
  fromDate?: string
  toDate?: string
  isRecurring?: boolean
  search?: string
}

export interface CategorySummary {
  categoryId: string
  categoryName: string
  icon?: string
  color?: string
  type: EntryType
  total: number
  percentual: number
  quantidade: number
}

export interface MonthlyFinancial {
  ano: number
  mes: number
  label: string
  totalReceitas: number
  totalDespesas: number
  saldo: number
}

export interface FinancialSummary {
  totalReceitas: number
  totalDespesas: number
  saldo: number
  quantidadeReceitas: number
  quantidadeDespesas: number
  porCategoria: CategorySummary[]
  historicoMensal: MonthlyFinancial[]
}
