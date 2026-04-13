export interface Wallet {
  id: string
  userId?: string
  currency: string
  balance: number
  createdAt: string
}

export interface CreateWalletRequest {
  currency: string
}
