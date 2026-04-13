import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, RegisterRequest } from '../types'
import { ProfileType, PlanType } from '../types'
import { authService } from '../services/authService'
import { MOCK_CREDENTIALS, mockAuthResponse } from '../mocks/mockData'

/** Habilita o modo de demonstração sem backend rodando */
const MOCK_MODE = false

interface AuthStore {
  user: User | null
  token: string | null
  refreshToken: string | null
  expiresAt: string | null
  isAuthenticated: boolean
  pendingEmail: string | null
  pendingType: 0 | 1          // 0=login 2FA, 1=registration
  isTwoFaPending: boolean

  login: (email: string, password: string) => Promise<void>
  register: (payload: RegisterRequest) => Promise<void>
  verifyCode: (email: string, code: string) => Promise<void>
  fetchMe: () => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      expiresAt: null,
      isAuthenticated: false,
      pendingEmail: null,
      pendingType: 0,
      isTwoFaPending: false,

      /**
       * Etapa 1 do login: valida credenciais → backend envia código 2FA.
       */
      login: async (email: string, password: string) => {
        if (MOCK_MODE) {
          if (email !== MOCK_CREDENTIALS.email || password !== MOCK_CREDENTIALS.password)
            throw new Error('Credenciais inválidas. Use: demo@economyportfolio.com / Demo@1234')
          set({ pendingEmail: email, pendingType: 0, isTwoFaPending: true })
          return
        }
        await authService.login({ email, password })
        set({ pendingEmail: email, pendingType: 0, isTwoFaPending: true })
      },

      /**
       * Etapa 1 do registro: cria conta com perfil → backend envia código 2FA.
       */
      register: async (payload: RegisterRequest) => {
        if (MOCK_MODE) {
          set({ pendingEmail: payload.email, pendingType: 1, isTwoFaPending: true })
          return
        }
        await authService.register(payload)
        set({ pendingEmail: payload.email, pendingType: 1, isTwoFaPending: true })
      },

      /**
       * Etapa 2: valida código 2FA → recebe JWT + User com profileType e planType.
       */
      verifyCode: async (email: string, code: string) => {
        if (MOCK_MODE) {
          if (code !== MOCK_CREDENTIALS.twoFaCode)
            throw new Error('Código inválido. Use: 123456')
          set({
            user: mockAuthResponse.user,
            token: mockAuthResponse.token,
            refreshToken: mockAuthResponse.refreshToken,
            expiresAt: mockAuthResponse.expiresAt,
            isAuthenticated: true,
            pendingEmail: null,
            isTwoFaPending: false,
          })
          return
        }
        const type = get().pendingType
        const response = await authService.verifyCode({ email, code }, type)
        set({
          user: response.user,
          token: response.token,
          refreshToken: response.refreshToken,
          expiresAt: response.expiresAt,
          isAuthenticated: true,
          pendingEmail: null,
          isTwoFaPending: false,
        })
      },

      fetchMe: async () => {
        if (MOCK_MODE) return
        const user = await authService.getMe()
        set({ user })
      },

      logout: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          expiresAt: null,
          isAuthenticated: false,
          pendingEmail: null,
          isTwoFaPending: false,
        })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

/** Helper: retorna true se o usuário é Contador */
export function useIsContador() {
  return useAuthStore((s) => s.user?.profileType === ProfileType.Contador)
}

/** Helper: retorna true se o usuário é Empresa */
export function useIsEmpresa() {
  return useAuthStore((s) => s.user?.profileType === ProfileType.Empresa)
}

/** Helper: retorna true se o usuário tem plano Pro */
export function useIsPro() {
  return useAuthStore((s) => s.user?.planType === PlanType.Pro)
}
