/**
 * @fileoverview Mock data para modo de prototipagem/demo
 * Credenciais: demo@economyportfolio.com / Demo@1234
 * Código 2FA:  123456
 */

import type {
  User,
  AuthResponse,
  Wallet,
  Asset,
  Position,
  PositionSummary,
  Transaction,
  TransactionSummary,
  Category,
  FinancialEntry,
  FinancialSummary,
  Client,
} from '../types'
import { ProfileType, PlanType, CategoryType, EntryType } from '../types'

// ─── Auth ────────────────────────────────────────────────────────────────────

export const MOCK_CREDENTIALS = {
  email: 'demo@economyportfolio.com',
  password: 'Demo@1234',
  twoFaCode: '123456',
}

export const mockUser: User = {
  id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  name: 'Kruegger Demo',
  email: 'demo@economyportfolio.com',
  profileType: ProfileType.PessoaFisica,
  planType: PlanType.Basic,
  createdAt: '2025-01-15T10:00:00Z',
}

export const mockAuthResponse: AuthResponse = {
  token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock',
  refreshToken: 'mock-refresh-token-abc123',
  expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  user: mockUser,
}

// ─── Categories (sistema) ────────────────────────────────────────────────────

export const mockCategories: Category[] = [
  // Receitas
  { id: '10000000-0000-0000-0000-000000000001', name: 'Salário',         type: CategoryType.Receita, icon: '💰', color: '#4CAF50', isSystem: true,  isActive: true },
  { id: '10000000-0000-0000-0000-000000000002', name: 'Freelance',       type: CategoryType.Receita, icon: '💻', color: '#8BC34A', isSystem: true,  isActive: true },
  { id: '10000000-0000-0000-0000-000000000003', name: 'Investimentos',   type: CategoryType.Receita, icon: '📈', color: '#009688', isSystem: true,  isActive: true },
  { id: '10000000-0000-0000-0000-000000000004', name: 'Outras Receitas', type: CategoryType.Receita, icon: '➕', color: '#607D8B', isSystem: true,  isActive: true },
  // Despesas
  { id: '20000000-0000-0000-0000-000000000001', name: 'Alimentação',     type: CategoryType.Despesa, icon: '🍽️', color: '#FF5722', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000002', name: 'Moradia',         type: CategoryType.Despesa, icon: '🏠', color: '#795548', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000003', name: 'Transporte',      type: CategoryType.Despesa, icon: '🚗', color: '#FF9800', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000004', name: 'Saúde',           type: CategoryType.Despesa, icon: '🏥', color: '#E91E63', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000005', name: 'Educação',        type: CategoryType.Despesa, icon: '📚', color: '#3F51B5', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000006', name: 'Lazer',           type: CategoryType.Despesa, icon: '🎉', color: '#9C27B0', isSystem: true,  isActive: true },
  { id: '20000000-0000-0000-0000-000000000007', name: 'Outras Despesas', type: CategoryType.Despesa, icon: '➖', color: '#9E9E9E', isSystem: true,  isActive: true },
  // Ambas
  { id: '30000000-0000-0000-0000-000000000001', name: 'Transferência',   type: CategoryType.Ambas,   icon: '🔄', color: '#00BCD4', isSystem: true,  isActive: true },
]

// ─── FinancialEntries ────────────────────────────────────────────────────────

export const mockFinancialEntries: FinancialEntry[] = [
  {
    id: 'fe-001',
    categoryId: '10000000-0000-0000-0000-000000000001',
    categoryName: 'Salário',
    categoryIcon: '💰',
    categoryColor: '#4CAF50',
    type: EntryType.Receita,
    amount: 6800.00,
    description: 'Salário Janeiro',
    entryDate: '2026-01-05T10:00:00Z',
    isRecurring: true,
    recurrenceInterval: 'Monthly',
    createdAt: '2026-01-05T10:00:00Z',
  },
  {
    id: 'fe-002',
    categoryId: '20000000-0000-0000-0000-000000000002',
    categoryName: 'Moradia',
    categoryIcon: '🏠',
    categoryColor: '#795548',
    type: EntryType.Despesa,
    amount: 1800.00,
    description: 'Aluguel Janeiro',
    entryDate: '2026-01-10T10:00:00Z',
    isRecurring: true,
    recurrenceInterval: 'Monthly',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'fe-003',
    categoryId: '20000000-0000-0000-0000-000000000001',
    categoryName: 'Alimentação',
    categoryIcon: '🍽️',
    categoryColor: '#FF5722',
    type: EntryType.Despesa,
    amount: 950.00,
    description: 'Supermercado Janeiro',
    entryDate: '2026-01-15T10:00:00Z',
    isRecurring: false,
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'fe-004',
    categoryId: '20000000-0000-0000-0000-000000000003',
    categoryName: 'Transporte',
    categoryIcon: '🚗',
    categoryColor: '#FF9800',
    type: EntryType.Despesa,
    amount: 420.00,
    description: 'Combustível + UBER Janeiro',
    entryDate: '2026-01-20T10:00:00Z',
    isRecurring: false,
    createdAt: '2026-01-20T10:00:00Z',
  },
  {
    id: 'fe-005',
    categoryId: '10000000-0000-0000-0000-000000000002',
    categoryName: 'Freelance',
    categoryIcon: '💻',
    categoryColor: '#8BC34A',
    type: EntryType.Receita,
    amount: 2400.00,
    description: 'Projeto site e-commerce',
    entryDate: '2026-01-28T10:00:00Z',
    isRecurring: false,
    createdAt: '2026-01-28T10:00:00Z',
  },
  {
    id: 'fe-006',
    categoryId: '10000000-0000-0000-0000-000000000001',
    categoryName: 'Salário',
    categoryIcon: '💰',
    categoryColor: '#4CAF50',
    type: EntryType.Receita,
    amount: 6800.00,
    description: 'Salário Fevereiro',
    entryDate: '2026-02-05T10:00:00Z',
    isRecurring: true,
    recurrenceInterval: 'Monthly',
    createdAt: '2026-02-05T10:00:00Z',
  },
  {
    id: 'fe-007',
    categoryId: '20000000-0000-0000-0000-000000000002',
    categoryName: 'Moradia',
    categoryIcon: '🏠',
    categoryColor: '#795548',
    type: EntryType.Despesa,
    amount: 1800.00,
    description: 'Aluguel Fevereiro',
    entryDate: '2026-02-10T10:00:00Z',
    isRecurring: true,
    recurrenceInterval: 'Monthly',
    createdAt: '2026-02-10T10:00:00Z',
  },
  {
    id: 'fe-008',
    categoryId: '20000000-0000-0000-0000-000000000006',
    categoryName: 'Lazer',
    categoryIcon: '🎉',
    categoryColor: '#9C27B0',
    type: EntryType.Despesa,
    amount: 380.00,
    description: 'Cinema + jantar',
    entryDate: '2026-02-14T10:00:00Z',
    isRecurring: false,
    createdAt: '2026-02-14T10:00:00Z',
  },
  {
    id: 'fe-009',
    categoryId: '10000000-0000-0000-0000-000000000001',
    categoryName: 'Salário',
    categoryIcon: '💰',
    categoryColor: '#4CAF50',
    type: EntryType.Receita,
    amount: 6800.00,
    description: 'Salário Março',
    entryDate: '2026-03-05T10:00:00Z',
    isRecurring: true,
    recurrenceInterval: 'Monthly',
    createdAt: '2026-03-05T10:00:00Z',
  },
  {
    id: 'fe-010',
    categoryId: '20000000-0000-0000-0000-000000000004',
    categoryName: 'Saúde',
    categoryIcon: '🏥',
    categoryColor: '#E91E63',
    type: EntryType.Despesa,
    amount: 310.00,
    description: 'Consulta médica + exames',
    entryDate: '2026-03-12T10:00:00Z',
    isRecurring: false,
    createdAt: '2026-03-12T10:00:00Z',
  },
]

export const mockFinancialSummary: FinancialSummary = {
  totalReceitas: 16000.00,
  totalDespesas: 5660.00,
  saldo: 10340.00,
  quantidadeReceitas: 4,
  quantidadeDespesas: 6,
  porCategoria: [
    { categoryId: '10000000-0000-0000-0000-000000000001', categoryName: 'Salário',       icon: '💰', color: '#4CAF50', type: EntryType.Receita, total: 13600.00, percentual: 85.0, quantidade: 3 },
    { categoryId: '10000000-0000-0000-0000-000000000002', categoryName: 'Freelance',     icon: '💻', color: '#8BC34A', type: EntryType.Receita, total: 2400.00,  percentual: 15.0, quantidade: 1 },
    { categoryId: '20000000-0000-0000-0000-000000000002', categoryName: 'Moradia',       icon: '🏠', color: '#795548', type: EntryType.Despesa, total: 3600.00,  percentual: 63.6, quantidade: 2 },
    { categoryId: '20000000-0000-0000-0000-000000000001', categoryName: 'Alimentação',   icon: '🍽️', color: '#FF5722', type: EntryType.Despesa, total: 950.00,   percentual: 16.8, quantidade: 1 },
    { categoryId: '20000000-0000-0000-0000-000000000003', categoryName: 'Transporte',    icon: '🚗', color: '#FF9800', type: EntryType.Despesa, total: 420.00,   percentual: 7.4,  quantidade: 1 },
    { categoryId: '20000000-0000-0000-0000-000000000006', categoryName: 'Lazer',         icon: '🎉', color: '#9C27B0', type: EntryType.Despesa, total: 380.00,   percentual: 6.7,  quantidade: 1 },
    { categoryId: '20000000-0000-0000-0000-000000000004', categoryName: 'Saúde',         icon: '🏥', color: '#E91E63', type: EntryType.Despesa, total: 310.00,   percentual: 5.5,  quantidade: 1 },
  ],
  historicoMensal: [
    { ano: 2026, mes: 1, label: 'Jan/26', totalReceitas: 9200.00,  totalDespesas: 3170.00, saldo: 6030.00 },
    { ano: 2026, mes: 2, label: 'Fev/26', totalReceitas: 6800.00,  totalDespesas: 2180.00, saldo: 4620.00 },
    { ano: 2026, mes: 3, label: 'Mar/26', totalReceitas: 6800.00,  totalDespesas: 310.00,  saldo: 6490.00 },
  ],
}

// ─── Clients (Contador) ──────────────────────────────────────────────────────

export const mockClients: Client[] = [
  {
    id: 'c-001',
    name: 'Padaria do João LTDA',
    email: 'joao@padaria.com.br',
    phone: '11999990001',
    document: '12345678000190',
    isActive: true,
    createdAt: '2025-06-01T10:00:00Z',
    totalLancamentos: 24,
  },
  {
    id: 'c-002',
    name: 'Maria Souza (MEI)',
    email: 'maria@outlook.com',
    phone: '11988880002',
    document: '98765432100',
    isActive: true,
    createdAt: '2025-07-15T10:00:00Z',
    totalLancamentos: 18,
  },
  {
    id: 'c-003',
    name: 'Consultório Dr. Silva',
    email: 'contato@drsilva.med.br',
    phone: '11977770003',
    document: '11223344000155',
    isActive: false,
    createdAt: '2025-08-20T10:00:00Z',
    totalLancamentos: 5,
    notes: 'Cliente inativo desde Nov/25',
  },
]

// ─── Wallets ─────────────────────────────────────────────────────────────────

export const mockWallets: Wallet[] = [
  { id: 'w1-brl-0001', userId: mockUser.id, currency: 'BRL', balance: 12580.45, createdAt: '2025-01-15T10:00:00Z' },
  { id: 'w2-usd-0002', userId: mockUser.id, currency: 'USD', balance: 2340.80,  createdAt: '2025-02-01T14:00:00Z' },
  { id: 'w3-eur-0003', userId: mockUser.id, currency: 'EUR', balance: 890.00,   createdAt: '2025-03-10T09:00:00Z' },
]

// ─── Assets ──────────────────────────────────────────────────────────────────

export const mockAssets: Asset[] = [
  { id: 'a1-petr4', symbol: 'PETR4', name: 'Petrobras PN',       type: 'STOCK',        currency: 'BRL', currentPrice: 37.85,    createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a2-vale3', symbol: 'VALE3', name: 'Vale ON',            type: 'STOCK',        currency: 'BRL', currentPrice: 62.40,    createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a3-itub4', symbol: 'ITUB4', name: 'Itaú Unibanco PN',  type: 'STOCK',        currency: 'BRL', currentPrice: 28.90,    createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a4-aapl',  symbol: 'AAPL',  name: 'Apple Inc.',         type: 'STOCK',        currency: 'USD', currentPrice: 185.40,   createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a5-btc',   symbol: 'BTC',   name: 'Bitcoin',            type: 'CRYPTO',       currency: 'USD', currentPrice: 68500.00, createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a6-eth',   symbol: 'ETH',   name: 'Ethereum',           type: 'CRYPTO',       currency: 'USD', currentPrice: 3200.00,  createdAt: '2025-01-01T00:00:00Z' },
  { id: 'a7-lft',   symbol: 'LFT',   name: 'Tesouro Selic 2027', type: 'FIXED_INCOME', currency: 'BRL', currentPrice: 13248.91, createdAt: '2025-01-01T00:00:00Z' },
]

// ─── Positions ────────────────────────────────────────────────────────────────

export const mockPositions: Position[] = [
  { id: 'p1', walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a1-petr4', assetSymbol: 'PETR4', assetName: 'Petrobras PN',    assetType: 'STOCK',        assetCurrentPrice: 37.85,    quantity: 200,  averagePrice: 31.20,    totalInvested: 6240.00,  currentValue: 7570.00,   profitLoss: 1330.00,  profitLossPercentage: 21.31, updatedAt: '2025-03-20T12:00:00Z' },
  { id: 'p2', walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a2-vale3', assetSymbol: 'VALE3', assetName: 'Vale ON',         assetType: 'STOCK',        assetCurrentPrice: 62.40,    quantity: 100,  averagePrice: 68.50,    totalInvested: 6850.00,  currentValue: 6240.00,   profitLoss: -610.00,  profitLossPercentage: -8.91, updatedAt: '2025-03-20T12:00:00Z' },
  { id: 'p3', walletId: 'w2-usd-0002', walletCurrency: 'USD', assetId: 'a5-btc',   assetSymbol: 'BTC',   assetName: 'Bitcoin',         assetType: 'CRYPTO',       assetCurrentPrice: 68500.00, quantity: 0.05, averagePrice: 42000.00, totalInvested: 2100.00,  currentValue: 3425.00,   profitLoss: 1325.00,  profitLossPercentage: 63.10, updatedAt: '2025-03-20T12:00:00Z' },
  { id: 'p4', walletId: 'w2-usd-0002', walletCurrency: 'USD', assetId: 'a6-eth',   assetSymbol: 'ETH',   assetName: 'Ethereum',        assetType: 'CRYPTO',       assetCurrentPrice: 3200.00,  quantity: 0.5,  averagePrice: 2800.00,  totalInvested: 1400.00,  currentValue: 1600.00,   profitLoss: 200.00,   profitLossPercentage: 14.29, updatedAt: '2025-03-20T12:00:00Z' },
  { id: 'p5', walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a7-lft',   assetSymbol: 'LFT',   assetName: 'Tesouro Selic 2027', assetType: 'FIXED_INCOME', assetCurrentPrice: 13248.91, quantity: 1, averagePrice: 12500.00, totalInvested: 12500.00, currentValue: 13248.91, profitLoss: 748.91,  profitLossPercentage: 5.99,  updatedAt: '2025-03-20T12:00:00Z' },
]

export const mockPortfolioSummary: PositionSummary = {
  totalInvested: 28090.00,
  totalCurrentValue: 32083.91,
  totalProfitLoss: 3993.91,
  totalProfitLossPercentage: 14.22,
  positionCount: 5,
  totalWalletBalance: 15811.25,
  walletBalances: [
    { walletId: 'w1-brl-0001', currency: 'BRL', balance: 12580.45 },
    { walletId: 'w2-usd-0002', currency: 'USD', balance: 2340.80 },
    { walletId: 'w3-eur-0003', currency: 'EUR', balance: 890.00 },
  ],
  assetAllocations: [
    { assetSymbol: 'PETR4', assetName: 'Petrobras PN',   assetType: 'STOCK',        currentValue: 7570.00,   percentage: 23.59, profitLoss: 1330.00,  profitLossPercentage: 21.31 },
    { assetSymbol: 'VALE3', assetName: 'Vale ON',         assetType: 'STOCK',        currentValue: 6240.00,   percentage: 19.45, profitLoss: -610.00,  profitLossPercentage: -8.91 },
    { assetSymbol: 'BTC',   assetName: 'Bitcoin',         assetType: 'CRYPTO',       currentValue: 3425.00,   percentage: 10.68, profitLoss: 1325.00,  profitLossPercentage: 63.10 },
    { assetSymbol: 'ETH',   assetName: 'Ethereum',        assetType: 'CRYPTO',       currentValue: 1600.00,   percentage: 4.99,  profitLoss: 200.00,   profitLossPercentage: 14.29 },
    { assetSymbol: 'LFT',   assetName: 'Tesouro Selic',   assetType: 'FIXED_INCOME', currentValue: 13248.91,  percentage: 41.29, profitLoss: 748.91,   profitLossPercentage: 5.99  },
  ],
}

// ─── Transactions ─────────────────────────────────────────────────────────────

export const mockTransactions: Transaction[] = [
  { id: 't1',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: null,       assetSymbol: null,   type: 'DEPOSIT',    quantity: null, price: null,     total: 5000.00,  transactionAt: '2025-01-20T10:30:00Z', createdAt: '2025-01-20T10:30:00Z' },
  { id: 't2',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a1-petr4', assetSymbol: 'PETR4', type: 'BUY',       quantity: 100,  price: 31.20,    total: 3120.00,  transactionAt: '2025-01-25T14:00:00Z', createdAt: '2025-01-25T14:00:00Z' },
  { id: 't3',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: null,       assetSymbol: null,   type: 'DEPOSIT',    quantity: null, price: null,     total: 8000.00,  transactionAt: '2025-02-05T09:00:00Z', createdAt: '2025-02-05T09:00:00Z' },
  { id: 't4',  walletId: 'w2-usd-0002', walletCurrency: 'USD', assetId: null,       assetSymbol: null,   type: 'CONVERSION', quantity: null, price: 5.00,     total: 2000.00,  transactionAt: '2025-02-10T11:00:00Z', createdAt: '2025-02-10T11:00:00Z' },
  { id: 't5',  walletId: 'w2-usd-0002', walletCurrency: 'USD', assetId: 'a5-btc',   assetSymbol: 'BTC',  type: 'BUY',        quantity: 0.05, price: 42000.00, total: 2100.00,  transactionAt: '2025-02-15T16:30:00Z', createdAt: '2025-02-15T16:30:00Z' },
  { id: 't6',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a2-vale3', assetSymbol: 'VALE3', type: 'BUY',       quantity: 100,  price: 68.50,    total: 6850.00,  transactionAt: '2025-02-20T13:00:00Z', createdAt: '2025-02-20T13:00:00Z' },
  { id: 't7',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a1-petr4', assetSymbol: 'PETR4', type: 'BUY',       quantity: 100,  price: 31.20,    total: 3120.00,  transactionAt: '2025-03-01T10:00:00Z', createdAt: '2025-03-01T10:00:00Z' },
  { id: 't8',  walletId: 'w2-usd-0002', walletCurrency: 'USD', assetId: 'a6-eth',   assetSymbol: 'ETH',  type: 'BUY',        quantity: 0.5,  price: 2800.00,  total: 1400.00,  transactionAt: '2025-03-05T15:00:00Z', createdAt: '2025-03-05T15:00:00Z' },
  { id: 't9',  walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: null,       assetSymbol: null,   type: 'DEPOSIT',    quantity: null, price: null,     total: 3500.00,  transactionAt: '2025-03-10T09:00:00Z', createdAt: '2025-03-10T09:00:00Z' },
  { id: 't10', walletId: 'w1-brl-0001', walletCurrency: 'BRL', assetId: 'a7-lft',   assetSymbol: 'LFT',  type: 'BUY',        quantity: 1,    price: 12500.00, total: 12500.00, transactionAt: '2025-03-15T11:00:00Z', createdAt: '2025-03-15T11:00:00Z' },
]

export const mockTransactionsSummary: TransactionSummary = {
  totalDeposits: 16500.00,
  totalBuys: 29090.00,
  totalSells: 0,
  totalConversions: 2000.00,
  transactionCount: 10,
  byType: [
    { type: 'DEPOSIT',    count: 3, total: 16500.00 },
    { type: 'BUY',        count: 6, total: 29090.00 },
    { type: 'CONVERSION', count: 1, total: 2000.00  },
  ],
  monthlyHistory: [
    { year: 2025, month: 1, label: 'Jan', totalDeposits: 5000.00,  totalBuys: 3120.00,  totalSells: 0, totalConversions: 0,      transactionCount: 2 },
    { year: 2025, month: 2, label: 'Fev', totalDeposits: 8000.00,  totalBuys: 12070.00, totalSells: 0, totalConversions: 2000.00, transactionCount: 4 },
    { year: 2025, month: 3, label: 'Mar', totalDeposits: 3500.00,  totalBuys: 17020.00, totalSells: 0, totalConversions: 0,       transactionCount: 4 },
  ],
}
