export interface Client {
  id: string
  name: string
  email?: string
  phone?: string
  document?: string
  notes?: string
  isActive: boolean
  createdAt: string
  totalLancamentos: number
}

export interface CreateClientRequest {
  name: string
  email?: string
  phone?: string
  document?: string
  notes?: string
}

export interface UpdateClientRequest {
  name?: string
  email?: string
  phone?: string
  document?: string
  notes?: string
  isActive?: boolean
}
