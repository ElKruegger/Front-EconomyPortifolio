export type TransactionType = 'DEPOSIT' | 'BUY' | 'SELL' | 'CONVERSION'

export interface Transaction {
  id: string
  walletId: string
  walletCurrency: string
  assetId: string | null
  assetSymbol: string | null
  type: TransactionType
  quantity: number | null
  price: number | null
  total: number
  transactionAt: string
  createdAt: string
}

/** Filtros opcionais para GET /transactions e GET /transactions/summary */
export interface TransactionFilters {
  type?: TransactionType
  currency?: string
  assetId?: string
  fromDate?: string
  toDate?: string
}

/** POST /transactions/deposit */
export interface DepositRequest {
  amount: number
}

/** POST /transactions/convert */
export interface ConvertRequest {
  fromCurrency: string
  toCurrency: string
  amount: number
  exchangeRate: number
}

/** POST /transactions/buy */
export interface BuyRequest {
  assetId: string
  quantity: number
  price: number
}

/** POST /transactions/sell */
export interface SellRequest {
  assetId: string
  quantity: number
  price: number
}

/** GET /transactions/summary → byType[] */
export interface TransactionByType {
  type: TransactionType
  count: number
  total: number
}

/** GET /transactions/summary → monthlyHistory[] */
export interface TransactionMonthlyHistory {
  year: number
  month: number
  label: string
  totalDeposits: number
  totalBuys: number
  totalSells: number
  totalConversions: number
  transactionCount: number
}

/** GET /transactions/summary */
export interface TransactionSummary {
  totalDeposits: number
  totalBuys: number
  totalSells: number
  totalConversions: number
  transactionCount: number
  byType: TransactionByType[]
  monthlyHistory: TransactionMonthlyHistory[]
}
