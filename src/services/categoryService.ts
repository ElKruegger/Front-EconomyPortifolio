import { api } from './api'
import type { Category, CreateCategoryRequest, UpdateCategoryRequest } from '../types'
import type { CategoryType } from '../types'

export const categoryService = {
  /**
   * GET /categories
   * Lista as categorias disponíveis para o usuário (sistema + personalizadas).
   * @param type - Filtra por tipo: 0=Receita, 1=Despesa, 2=Ambas. undefined=todas.
   * @param onlyActive - Se true, retorna apenas ativas (padrão: true).
   */
  async getAll(type?: CategoryType, onlyActive = true): Promise<Category[]> {
    const params: Record<string, unknown> = { onlyActive }
    if (type !== undefined) params.type = type
    const { data } = await api.get<Category[]>('/categories', { params })
    return data
  },

  /**
   * GET /categories/:id
   */
  async getById(id: string): Promise<Category> {
    const { data } = await api.get<Category>(`/categories/${id}`)
    return data
  },

  /**
   * POST /categories
   * Cria categoria personalizada (plano Pro).
   */
  async create(payload: CreateCategoryRequest): Promise<Category> {
    const { data } = await api.post<Category>('/categories', payload)
    return data
  },

  /**
   * PUT /categories/:id
   * Atualiza categoria personalizada (não do sistema).
   */
  async update(id: string, payload: UpdateCategoryRequest): Promise<Category> {
    const { data } = await api.put<Category>(`/categories/${id}`, payload)
    return data
  },

  /**
   * DELETE /categories/:id
   * Desativa categoria personalizada (soft delete).
   */
  async delete(id: string): Promise<void> {
    await api.delete(`/categories/${id}`)
  },
}
