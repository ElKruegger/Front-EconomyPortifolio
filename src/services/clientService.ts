import { api } from './api'
import type { Client, CreateClientRequest, UpdateClientRequest } from '../types'

export const clientService = {
  /**
   * GET /clients
   * Lista os clientes do Contador autenticado.
   */
  async getAll(onlyActive = true): Promise<Client[]> {
    const { data } = await api.get<Client[]>('/clients', { params: { onlyActive } })
    return data
  },

  /**
   * GET /clients/:id
   */
  async getById(id: string): Promise<Client> {
    const { data } = await api.get<Client>(`/clients/${id}`)
    return data
  },

  /**
   * POST /clients
   * Cria novo cliente (exclusivo para perfil Contador).
   */
  async create(payload: CreateClientRequest): Promise<Client> {
    const { data } = await api.post<Client>('/clients', payload)
    return data
  },

  /**
   * PUT /clients/:id
   * Atualiza dados de um cliente.
   */
  async update(id: string, payload: UpdateClientRequest): Promise<Client> {
    const { data } = await api.put<Client>(`/clients/${id}`, payload)
    return data
  },

  /**
   * DELETE /clients/:id
   * Arquiva o cliente (soft delete — IsActive=false).
   */
  async archive(id: string): Promise<void> {
    await api.delete(`/clients/${id}`)
  },
}
