// ─── Enums (espelham os valores inteiros do backend C#) ──────────────────────

/** 0=PessoaFisica | 1=Empresa | 2=Contador */
export const ProfileType = {
  PessoaFisica: 0,
  Empresa: 1,
  Contador: 2,
} as const
export type ProfileType = (typeof ProfileType)[keyof typeof ProfileType]

/** 0=Basic | 1=Pro */
export const PlanType = {
  Basic: 0,
  Pro: 1,
} as const
export type PlanType = (typeof PlanType)[keyof typeof PlanType]

// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  profileType: ProfileType
  planType: PlanType
  companyName?: string
  planExpiresAt?: string
  createdAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  profileType: ProfileType
  companyName?: string
}

export interface AuthResponse {
  token: string
  refreshToken: string
  expiresAt: string
  user: User
}

export interface VerifyCodeRequest {
  email: string
  code: string
}

export interface MessageResponse {
  message: string
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const PROFILE_TYPE_LABELS: Record<ProfileType, string> = {
  [ProfileType.PessoaFisica]: 'Pessoa Física',
  [ProfileType.Empresa]: 'Empresa',
  [ProfileType.Contador]: 'Contador',
}

export const PLAN_TYPE_LABELS: Record<PlanType, string> = {
  [PlanType.Basic]: 'Basic',
  [PlanType.Pro]: 'Pro',
}
