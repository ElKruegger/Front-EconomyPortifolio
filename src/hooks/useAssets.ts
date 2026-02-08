import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { assetService } from '../services/assetService'
import type { CreateAssetRequest, UpdateAssetPriceRequest } from '../types'

export function useAssets() {
  return useQuery({
    queryKey: ['assets'],
    queryFn: () => assetService.getAll(),
  })
}

export function useAsset(id: string) {
  return useQuery({
    queryKey: ['assets', id],
    queryFn: () => assetService.getById(id),
    enabled: !!id,
  })
}

export function useAssetBySymbol(symbol: string) {
  return useQuery({
    queryKey: ['assets', 'symbol', symbol],
    queryFn: () => assetService.getBySymbol(symbol),
    enabled: !!symbol,
  })
}

export function useCreateAsset() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateAssetRequest) => assetService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
    },
  })
}

export function useUpdateAssetPrice() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...payload }: UpdateAssetPriceRequest & { id: string }) =>
      assetService.updatePrice(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['positions'] })
    },
  })
}
