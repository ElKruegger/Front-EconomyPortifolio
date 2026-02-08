export interface Wallet {
  id: string
  currency: string
  balance: number
  createdAt: string
}

export interface CreateWalletRequest {
  currency: string
}
