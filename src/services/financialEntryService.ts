import { api } from './api'
import type {
  FinancialEntry,
  CreateFinancialEntryRequest,
  UpdateFinancialEntryRequest,
  FinancialEntryFilters,
  FinancialSummary,
} from '../types'

export const financialEntryService = {
  /**
   * GET /financial-entries
   * Lista lançamentos com filtros combinados.
   */
  async getAll(filters?: FinancialEntryFilters): Promise<FinancialEntry[]> {
    const { data } = await api.get<FinancialEntry[]>('/financial-entries', { params: filters })
    return data
  },

  /**
   * GET /financial-entries/summary
   * Resumo financeiro por período: totais, por categoria e histórico mensal.
   * Alimenta o dashboard principal.
   */
  async getSummary(filters?: FinancialEntryFilters): Promise<FinancialSummary> {
    const { data } = await api.get<FinancialSummary>('/financial-entries/summary', { params: filters })
    return data
  },

  /**
   * GET /financial-entries/:id
   */
  async getById(id: string): Promise<FinancialEntry> {
    const { data } = await api.get<FinancialEntry>(`/financial-entries/${id}`)
    return data
  },

  /**
   * POST /financial-entries
   * Cria novo lançamento de receita ou despesa.
   */
  async create(payload: CreateFinancialEntryRequest): Promise<FinancialEntry> {
    const { data } = await api.post<FinancialEntry>('/financial-entries', payload)
    return data
  },

  /**
   * PUT /financial-entries/:id
   * Atualiza lançamento existente.
   */
  async update(id: string, payload: UpdateFinancialEntryRequest): Promise<FinancialEntry> {
    const { data } = await api.put<FinancialEntry>(`/financial-entries/${id}`, payload)
    return data
  },

  /**
   * DELETE /financial-entries/:id
   * Remove permanentemente um lançamento.
   */
  async delete(id: string): Promise<void> {
    await api.delete(`/financial-entries/${id}`)
  },
}
