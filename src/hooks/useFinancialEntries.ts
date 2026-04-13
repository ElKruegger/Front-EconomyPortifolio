import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { financialEntryService } from '../services/financialEntryService'
import type {
  CreateFinancialEntryRequest,
  UpdateFinancialEntryRequest,
  FinancialEntryFilters,
} from '../types'

const QUERY_KEY = 'financial-entries'

/** Lista lançamentos com filtros combinados. */
export function useFinancialEntries(filters?: FinancialEntryFilters) {
  return useQuery({
    queryKey: [QUERY_KEY, filters],
    queryFn: () => financialEntryService.getAll(filters),
  })
}

/** Resumo financeiro (totais + por categoria + histórico mensal) para o dashboard. */
export function useFinancialSummary(filters?: FinancialEntryFilters) {
  return useQuery({
    queryKey: [QUERY_KEY, 'summary', filters],
    queryFn: () => financialEntryService.getSummary(filters),
  })
}

/** Retorna um único lançamento pelo ID. */
export function useFinancialEntryById(id: string) {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => financialEntryService.getById(id),
    enabled: !!id,
  })
}

/** Cria novo lançamento (receita ou despesa). */
export function useCreateFinancialEntry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateFinancialEntryRequest) => financialEntryService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Atualiza lançamento existente. */
export function useUpdateFinancialEntry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateFinancialEntryRequest }) =>
      financialEntryService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Remove permanentemente um lançamento. */
export function useDeleteFinancialEntry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => financialEntryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}
