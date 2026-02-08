import { api } from './api'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from '../types'

export const authService = {
  /**
   * POST /auth/register
   * Body: { name, email, password }
   * Res:  { token, refreshToken, expiresAt, user: { id, name, email } }
   */
  async register(payload: RegisterRequest): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    return data
  },

  /**
   * POST /auth/login
   * Body: { email, password }
   * Res:  { token, refreshToken, expiresAt, user: { id, name, email } }
   */
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', credentials)
    return data
  },

  /**
   * GET /auth/me
   * Res: { id, name, email }
   */
  async getMe(): Promise<User> {
    const { data } = await api.get<User>('/auth/me')
    return data
  },
}
