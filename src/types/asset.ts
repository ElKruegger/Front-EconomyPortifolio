export interface Asset {
  id: string
  symbol: string
  name: string
  type: string
  currency: string
  currentPrice: number
  createdAt: string
}

export interface CreateAssetRequest {
  symbol: string
  name: string
  type: string
  currency: string
  currentPrice: number
}

export interface UpdateAssetPriceRequest {
  currentPrice: number
}
