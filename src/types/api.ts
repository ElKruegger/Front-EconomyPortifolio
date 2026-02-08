/**
 * Formato padrão de erro retornado pela API .NET
 */
export interface ApiError {
  statusCode: number
  message: string
  path: string
  method: string
  timestamp: string
  errors?: Record<string, string[]>
}

/**
 * Moedas válidas suportadas pela API
 */
export const CURRENCIES = [
  'BRL', 'USD', 'EUR', 'GBP', 'JPY', 'CNY', 'CHF', 'CAD', 'AUD', 'ARS', 'MXN',
  'BTC', 'ETH',
] as const

export type Currency = (typeof CURRENCIES)[number]
