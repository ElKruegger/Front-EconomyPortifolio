import { api } from './api'
import type { LoginRequest, RegisterRequest, AuthResponse, User, VerifyCodeRequest, MessageResponse } from '../types'

export const authService = {
  /**
   * POST /auth/register
   * Etapa 1 do registro: cria a conta → backend envia código 2FA.
   * profileType: 0=PessoaFisica, 1=Empresa, 2=Contador
   */
  async register(payload: RegisterRequest): Promise<MessageResponse> {
    const { data } = await api.post<MessageResponse>('/auth/register', payload)
    return data
  },

  /**
   * POST /auth/login
   * Etapa 1 do login: valida credenciais → backend envia código 2FA.
   */
  async login(credentials: LoginRequest): Promise<MessageResponse> {
    const { data } = await api.post<MessageResponse>('/auth/login', credentials)
    return data
  },

  /**
   * POST /auth/verify-code
   * Etapa 2: valida código → retorna JWT + RefreshToken + User.
   * type: 0=LoginTwoFa, 1=Registration, 2=PasswordReset
   */
  async verifyCode(payload: VerifyCodeRequest, type: 0 | 1 | 2 = 0): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/verify-code', { ...payload, type })
    return data
  },

  /**
   * GET /auth/me
   * Retorna os dados completos do usuário autenticado (incluindo profileType, planType).
   */
  async getMe(): Promise<User> {
    const { data } = await api.get<User>('/auth/me')
    return data
  },

  /**
   * POST /auth/forgot-password
   * Solicita código de reset de senha.
   */
  async forgotPassword(email: string): Promise<MessageResponse> {
    const { data } = await api.post<MessageResponse>('/auth/forgot-password', { email })
    return data
  },

  /**
   * POST /auth/reset-password
   * Redefine senha com o código recebido por e-mail.
   */
  async resetPassword(email: string, code: string, newPassword: string): Promise<MessageResponse> {
    const { data } = await api.post<MessageResponse>('/auth/reset-password', { email, code, newPassword })
    return data
  },
}
