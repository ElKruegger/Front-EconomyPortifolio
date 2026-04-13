import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { transactionService } from '../services/transactionService'
import type {
  TransactionFilters,
  DepositRequest,
  ConvertRequest,
  BuyRequest,
  SellRequest,
} from '../types'

/** Invalida todas as queries afetadas por uma transação */
function invalidateAfterTransaction(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: ['transactions'] })
  queryClient.invalidateQueries({ queryKey: ['positions'] })
  queryClient.invalidateQueries({ queryKey: ['wallets'] })
}

export function useTransactions(filters?: TransactionFilters) {
  return useQuery({
    queryKey: ['transactions', filters],
    queryFn: () => transactionService.getAll(filters),
  })
}

export function useTransaction(id: string) {
  return useQuery({
    queryKey: ['transactions', 'detail', id],
    queryFn: () => transactionService.getById(id),
    enabled: !!id,
  })
}

export function useTransactionSummary(filters?: TransactionFilters) {
  return useQuery({
    queryKey: ['transactions', 'summary', filters],
    queryFn: () => transactionService.getSummary(filters),
  })
}

/** Alias para uso no Dashboard */
export const useTransactionsSummary = useTransactionSummary

export function useDeposit() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: DepositRequest) => transactionService.deposit(payload),
    onSuccess: () => invalidateAfterTransaction(queryClient),
  })
}

export function useConvert() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ConvertRequest) => transactionService.convert(payload),
    onSuccess: () => invalidateAfterTransaction(queryClient),
  })
}

export function useBuy() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: BuyRequest) => transactionService.buy(payload),
    onSuccess: () => invalidateAfterTransaction(queryClient),
  })
}

export function useSell() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: SellRequest) => transactionService.sell(payload),
    onSuccess: () => invalidateAfterTransaction(queryClient),
  })
}
