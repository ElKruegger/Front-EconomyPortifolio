import { api } from './api'
import type { Wallet, CreateWalletRequest } from '../types'

export const walletService = {
  /**
   * GET /wallets
   * Res: [{ id, currency, balance, createdAt }]
   */
  async getAll(): Promise<Wallet[]> {
    const { data } = await api.get<Wallet[]>('/wallets')
    return data
  },

  /**
   * GET /wallets/{id}
   * Res: { id, currency, balance, createdAt }
   */
  async getById(id: string): Promise<Wallet> {
    const { data } = await api.get<Wallet>(`/wallets/${id}`)
    return data
  },

  /**
   * GET /wallets/currency/{currency}
   * Res: { id, currency, balance, createdAt }
   */
  async getByCurrency(currency: string): Promise<Wallet> {
    const { data } = await api.get<Wallet>(`/wallets/currency/${currency}`)
    return data
  },

  /**
   * POST /wallets
   * Body: { currency }
   * Res:  { id, currency, balance, createdAt }
   */
  async create(payload: CreateWalletRequest): Promise<Wallet> {
    const { data } = await api.post<Wallet>('/wallets', payload)
    return data
  },
}
