export interface Position {
  id: string
  walletId: string
  walletCurrency: string
  assetId: string
  assetSymbol: string
  assetName: string
  assetType: string
  assetCurrentPrice: number
  quantity: number
  averagePrice: number
  totalInvested: number
  currentValue: number
  profitLoss: number
  profitLossPercentage: number
  updatedAt: string
}

export interface WalletBalance {
  walletId: string
  currency: string
  balance: number
}

export interface AssetAllocation {
  assetSymbol: string
  assetName: string
  assetType: string
  currentValue: number
  percentage: number
  profitLoss: number
  profitLossPercentage: number
}

export interface PositionSummary {
  totalInvested: number
  totalCurrentValue: number
  totalProfitLoss: number
  totalProfitLossPercentage: number
  positionCount: number
  totalWalletBalance: number
  walletBalances: WalletBalance[]
  assetAllocations: AssetAllocation[]
}
