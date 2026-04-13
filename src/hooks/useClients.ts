import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { clientService } from '../services/clientService'
import type { CreateClientRequest, UpdateClientRequest } from '../types'

const QUERY_KEY = 'clients'

/** Lista os clientes do Contador autenticado. */
export function useClients(onlyActive = true) {
  return useQuery({
    queryKey: [QUERY_KEY, { onlyActive }],
    queryFn: () => clientService.getAll(onlyActive),
  })
}

/** Retorna um único cliente pelo ID. */
export function useClientById(id: string) {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => clientService.getById(id),
    enabled: !!id,
  })
}

/** Cria novo cliente. */
export function useCreateClient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateClientRequest) => clientService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Atualiza dados de um cliente. */
export function useUpdateClient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateClientRequest }) =>
      clientService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Arquiva um cliente (soft delete). */
export function useArchiveClient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => clientService.archive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}
