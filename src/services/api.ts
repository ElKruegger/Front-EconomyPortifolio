import axios from 'axios'
import type { AxiosError, InternalAxiosRequestConfig } from 'axios'
import type { ApiError } from '../types'

/**
 * Instância do Axios configurada para consumir a API .NET 8.0
 *
 * Base URL padrão: http://localhost:5000/api
 * Pode ser alterada via variável de ambiente VITE_API_BASE_URL
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Interceptor de Request:
 * Adiciona o token JWT automaticamente em todas as requisições autenticadas.
 * JWT expira em 30 minutos conforme configuração do backend.
 */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authStorage = localStorage.getItem('auth-storage')

    if (authStorage) {
      try {
        const { state } = JSON.parse(authStorage) as {
          state: { token: string | null }
        }

        if (state.token) {
          config.headers.Authorization = `Bearer ${state.token}`
        }
      } catch {
        // Se o parse falhar, continua sem token
      }
    }

    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  }
)

/**
 * Interceptor de Response:
 * - 401 Unauthorized: Token expirado (30min) ou inválido — redireciona para login
 * - Outros erros: Extrai o formato padrão { statusCode, message } da API
 */
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-storage')
      window.location.href = '/login'
    }

    // Extrai erro no formato padrão da API: { statusCode, message, path, method, timestamp, errors? }
    const apiError: ApiError = error.response?.data ?? {
      statusCode: error.response?.status ?? 500,
      message: error.message || 'Erro inesperado. Tente novamente.',
      path: error.config?.url ?? '',
      method: error.config?.method?.toUpperCase() ?? '',
      timestamp: new Date().toISOString(),
    }

    return Promise.reject(apiError)
  }
)

export { api }
