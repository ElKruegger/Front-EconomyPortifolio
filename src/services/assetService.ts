import { api } from './api'
import type { Asset, CreateAssetRequest, UpdateAssetPriceRequest } from '../types'

export const assetService = {
  /**
   * GET /assets
   * Res: [{ id, symbol, name, type, currency, currentPrice, createdAt }]
   */
  async getAll(): Promise<Asset[]> {
    const { data } = await api.get<Asset[]>('/assets')
    return data
  },

  /**
   * GET /assets/{id}
   * Res: { id, symbol, name, type, currency, currentPrice, createdAt }
   */
  async getById(id: string): Promise<Asset> {
    const { data } = await api.get<Asset>(`/assets/${id}`)
    return data
  },

  /**
   * GET /assets/symbol/{symbol}
   * Res: { id, symbol, name, type, currency, currentPrice, createdAt }
   */
  async getBySymbol(symbol: string): Promise<Asset> {
    const { data } = await api.get<Asset>(`/assets/symbol/${symbol}`)
    return data
  },

  /**
   * POST /assets
   * Body: { symbol, name, type, currency, currentPrice }
   * Res:  { id, symbol, name, type, currency, currentPrice, createdAt }
   */
  async create(payload: CreateAssetRequest): Promise<Asset> {
    const { data } = await api.post<Asset>('/assets', payload)
    return data
  },

  /**
   * PUT /assets/{id}/price
   * Body: { currentPrice }
   * Res:  { id, symbol, name, type, currency, currentPrice, createdAt }
   */
  async updatePrice(id: string, payload: UpdateAssetPriceRequest): Promise<Asset> {
    const { data } = await api.put<Asset>(`/assets/${id}/price`, payload)
    return data
  },
}
