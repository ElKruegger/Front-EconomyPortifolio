// ─── Enums ───────────────────────────────────────────────────────────────────

/** 0=Receita | 1=Despesa | 2=Ambas */
export const CategoryType = {
  Receita: 0,
  Despesa: 1,
  Ambas: 2,
} as const
export type CategoryType = (typeof CategoryType)[keyof typeof CategoryType]

// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface Category {
  id: string
  name: string
  type: CategoryType
  icon?: string
  color?: string
  isSystem: boolean
  isActive: boolean
}

export interface CreateCategoryRequest {
  name: string
  type: CategoryType
  icon?: string
  color?: string
}

export interface UpdateCategoryRequest {
  name?: string
  icon?: string
  color?: string
  isActive?: boolean
}
