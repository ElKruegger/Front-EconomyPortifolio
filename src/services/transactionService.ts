import { api } from './api'
import type {
  Transaction,
  TransactionFilters,
  TransactionSummary,
  DepositRequest,
  ConvertRequest,
  BuyRequest,
  SellRequest,
} from '../types'

export const transactionService = {
  /**
   * GET /transactions?type=&currency=&assetId=&fromDate=&toDate=
   * Res: [{ id, walletId, walletCurrency, assetId, assetSymbol, type,
   *         quantity, price, total, transactionAt, createdAt }]
   */
  async getAll(filters?: TransactionFilters): Promise<Transaction[]> {
    const { data } = await api.get<Transaction[]>('/transactions', { params: filters })
    return data
  },

  /**
   * GET /transactions/{id}
   * Res: (mesmo objeto acima)
   */
  async getById(id: string): Promise<Transaction> {
    const { data } = await api.get<Transaction>(`/transactions/${id}`)
    return data
  },

  /**
   * GET /transactions/summary?type=&currency=&assetId=&fromDate=&toDate=
   * Res: { totalDeposits, totalBuys, totalSells, totalConversions,
   *        transactionCount, byType, monthlyHistory }
   */
  async getSummary(filters?: TransactionFilters): Promise<TransactionSummary> {
    const { data } = await api.get<TransactionSummary>('/transactions/summary', { params: filters })
    return data
  },

  /**
   * POST /transactions/deposit
   * Body: { amount }
   * Res:  TransactionDto
   */
  async deposit(payload: DepositRequest): Promise<Transaction> {
    const { data } = await api.post<Transaction>('/transactions/deposit', payload)
    return data
  },

  /**
   * POST /transactions/convert
   * Body: { fromCurrency, toCurrency, amount, exchangeRate }
   * Res:  TransactionDto
   */
  async convert(payload: ConvertRequest): Promise<Transaction> {
    const { data } = await api.post<Transaction>('/transactions/convert', payload)
    return data
  },

  /**
   * POST /transactions/buy
   * Body: { assetId, quantity, price }
   * Res:  TransactionDto
   */
  async buy(payload: BuyRequest): Promise<Transaction> {
    const { data } = await api.post<Transaction>('/transactions/buy', payload)
    return data
  },

  /**
   * POST /transactions/sell
   * Body: { assetId, quantity, price }
   * Res:  TransactionDto
   */
  async sell(payload: SellRequest): Promise<Transaction> {
    const { data } = await api.post<Transaction>('/transactions/sell', payload)
    return data
  },
}
