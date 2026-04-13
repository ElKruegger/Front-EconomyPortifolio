import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { categoryService } from '../services/categoryService'
import type { CreateCategoryRequest, UpdateCategoryRequest } from '../types'
import type { CategoryType } from '../types'

const QUERY_KEY = 'categories'

/** Lista categorias disponíveis para o usuário (sistema + personalizadas). */
export function useCategories(type?: CategoryType, onlyActive = true) {
  return useQuery({
    queryKey: [QUERY_KEY, { type, onlyActive }],
    queryFn: () => categoryService.getAll(type, onlyActive),
  })
}

/** Retorna uma única categoria pelo ID. */
export function useCategoryById(id: string) {
  return useQuery({
    queryKey: [QUERY_KEY, id],
    queryFn: () => categoryService.getById(id),
    enabled: !!id,
  })
}

/** Cria categoria personalizada (plano Pro). */
export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateCategoryRequest) => categoryService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Atualiza categoria personalizada. */
export function useUpdateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateCategoryRequest }) =>
      categoryService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}

/** Desativa categoria personalizada (soft delete). */
export function useDeleteCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => categoryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    },
  })
}
