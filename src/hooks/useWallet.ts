import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { walletService } from '../services/walletService'
import type { CreateWalletRequest } from '../types'

export function useWallets() {
  return useQuery({
    queryKey: ['wallets'],
    queryFn: () => walletService.getAll(),
  })
}

export function useWallet(id: string) {
  return useQuery({
    queryKey: ['wallets', id],
    queryFn: () => walletService.getById(id),
    enabled: !!id,
  })
}

export function useWalletByCurrency(currency: string) {
  return useQuery({
    queryKey: ['wallets', 'currency', currency],
    queryFn: () => walletService.getByCurrency(currency),
    enabled: !!currency,
  })
}

export function useCreateWallet() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateWalletRequest) => walletService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallets'] })
    },
  })
}
