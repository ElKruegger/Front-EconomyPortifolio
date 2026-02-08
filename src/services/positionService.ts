import { api } from './api'
import type { Position, PositionSummary } from '../types'

export const positionService = {
  /**
   * GET /positions
   * Res: [{ id, walletId, walletCurrency, assetId, assetSymbol, assetName,
   *         assetType, assetCurrentPrice, quantity, averagePrice, totalInvested,
   *         currentValue, profitLoss, profitLossPercentage, updatedAt }]
   */
  async getAll(): Promise<Position[]> {
    const { data } = await api.get<Position[]>('/positions')
    return data
  },

  /**
   * GET /positions/{id}
   * Res: (mesmo objeto acima)
   */
  async getById(id: string): Promise<Position> {
    const { data } = await api.get<Position>(`/positions/${id}`)
    return data
  },

  /**
   * GET /positions/summary
   * Res: { totalInvested, totalCurrentValue, totalProfitLoss, totalProfitLossPercentage,
   *        positionCount, totalWalletBalance, walletBalances, assetAllocations }
   */
  async getSummary(): Promise<PositionSummary> {
    const { data } = await api.get<PositionSummary>('/positions/summary')
    return data
  },
}
