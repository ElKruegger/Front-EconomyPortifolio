import { useQuery } from '@tanstack/react-query'
import { positionService } from '../services/positionService'

export function usePositions() {
  return useQuery({
    queryKey: ['positions'],
    queryFn: () => positionService.getAll(),
  })
}

export function usePosition(id: string) {
  return useQuery({
    queryKey: ['positions', id],
    queryFn: () => positionService.getById(id),
    enabled: !!id,
  })
}

export function usePositionSummary() {
  return useQuery({
    queryKey: ['positions', 'summary'],
    queryFn: () => positionService.getSummary(),
  })
}
