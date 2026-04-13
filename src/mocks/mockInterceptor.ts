/**
 * @fileoverview Interceptor Axios para modo mock/demo.
 * Ao habilitar MOCK_MODE=true no authStore, este módulo é inicializado
 * no main.tsx e responde às chamadas da API com dados locais.
 *
 * Endpoints cobertos:
 *  - /auth/me
 *  - /categories (GET list, GET by id)
 *  - /financial-entries (GET list, GET summary, GET by id, POST, PUT, DELETE)
 *  - /clients (GET list, GET by id, POST, PUT, PATCH archive)
 *  - Endpoints legados: /wallets, /assets, /positions, /transactions
 */

import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import {
  mockUser,
  mockCategories,
  mockFinancialEntries,
  mockFinancialSummary,
  mockClients,
  // Legados
  mockWallets,
  mockAssets,
  mockPositions,
  mockPortfolioSummary,
  mockTransactions,
  mockTransactionsSummary,
} from './mockData'
import type { FinancialEntry, Client, FinancialEntryFilters } from '../types'
import { CategoryType, EntryType } from '../types'

/** Simula latência de rede */
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

/** Gera resposta de sucesso padronizada no formato esperado pelo Axios */
function ok(data: unknown, status = 200, config: AxiosRequestConfig = {}): AxiosResponse {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return { data, status, statusText: 'OK', headers: {} as any, config: config as any } as AxiosResponse
}

/** Estado mutável em memória para as novas entidades */
let _entries: FinancialEntry[] = [...mockFinancialEntries]
let _clients: Client[] = [...mockClients]

export function setupMockInterceptor() {
  axios.interceptors.request.use(async (config) => {
    const url = config.url ?? ''
    const method = config.method?.toLowerCase() ?? 'get'

    // ── Auth ──────────────────────────────────────────────────────────────
    if (url.includes('/auth/me')) {
      config.adapter = async () => {
        await delay()
        return ok(mockUser, 200, config)
      }
      return config
    }

    // ── Categories ─────────────────────────────────────────────────────────
    if (url.match(/\/categories\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay()
        const cat = mockCategories.find((c) => c.id === id) ?? null
        return ok(cat, cat ? 200 : 404, config)
      }
      return config
    }

    if (url.includes('/categories') && method === 'get') {
      config.adapter = async () => {
        await delay()
        const params = config.params as Record<string, string> | undefined
        const typeFilter = params?.type !== undefined ? Number(params.type) : undefined
        const onlyActive = params?.onlyActive !== 'false'
        let filtered = mockCategories
        if (typeFilter !== undefined) {
          filtered = filtered.filter(
            (c) =>
              c.type === typeFilter ||
              c.type === CategoryType.Ambas,
          )
        }
        if (onlyActive) filtered = filtered.filter((c) => c.isActive)
        return ok(filtered, 200, config)
      }
      return config
    }

    // ── Financial Entries — summary ────────────────────────────────────────
    if (url.includes('/financial-entries/summary')) {
      config.adapter = async () => {
        await delay()
        return ok(mockFinancialSummary, 200, config)
      }
      return config
    }

    // ── Financial Entries — by id ──────────────────────────────────────────
    if (url.match(/\/financial-entries\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay()
        const entry = _entries.find((e) => e.id === id) ?? null
        return ok(entry, entry ? 200 : 404, config)
      }
      return config
    }

    // ── Financial Entries — delete ─────────────────────────────────────────
    if (url.match(/\/financial-entries\/[^/]+$/) && method === 'delete') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay(200)
        _entries = _entries.filter((e) => e.id !== id)
        return ok(null, 204, config)
      }
      return config
    }

    // ── Financial Entries — update ─────────────────────────────────────────
    if (url.match(/\/financial-entries\/[^/]+$/) && method === 'put') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay(400)
        const body = JSON.parse(config.data ?? '{}')
        const idx = _entries.findIndex((e) => e.id === id)
        if (idx === -1) return ok(null, 404, config)
        _entries[idx] = { ..._entries[idx], ...body, updatedAt: new Date().toISOString() }
        return ok(_entries[idx], 200, config)
      }
      return config
    }

    // ── Financial Entries — create ─────────────────────────────────────────
    if (url.includes('/financial-entries') && method === 'post') {
      config.adapter = async () => {
        await delay(400)
        const body = JSON.parse(config.data ?? '{}')
        const catName = mockCategories.find((c) => c.id === body.categoryId)?.name ?? ''
        const newEntry: FinancialEntry = {
          id: crypto.randomUUID(),
          categoryId: body.categoryId,
          categoryName: catName,
          type: Number(body.type ?? body.entryType) as typeof EntryType[keyof typeof EntryType],
          amount: Number(body.amount),
          description: body.description,
          entryDate: body.entryDate ?? new Date().toISOString().slice(0, 10),
          notes: body.notes,
          isRecurring: body.isRecurring ?? false,
          createdAt: new Date().toISOString(),
        }
        _entries = [newEntry, ..._entries]
        return ok(newEntry, 201, config)
      }
      return config
    }

    // ── Financial Entries — list ───────────────────────────────────────────
    if (url.includes('/financial-entries') && method === 'get') {
      config.adapter = async () => {
        await delay()
        const params = (config.params ?? {}) as FinancialEntryFilters & Record<string, unknown>
        let result = [..._entries]
        if (params.type !== undefined) {
          result = result.filter((e) => e.type === Number(params.type))
        }
        if (params.categoryId) {
          result = result.filter((e) => e.categoryId === params.categoryId)
        }
        if (params.fromDate) {
          result = result.filter((e) => e.entryDate >= (params.fromDate as string))
        }
        if (params.toDate) {
          result = result.filter((e) => e.entryDate <= (params.toDate as string))
        }
        if (params.clientId) {
          result = result.filter((e) => e.clientId === params.clientId)
        }
        // Ordena do mais recente para o mais antigo
        result.sort((a, b) => b.entryDate.localeCompare(a.entryDate))
        return ok(result, 200, config)
      }
      return config
    }

    // ── Clients — by id ────────────────────────────────────────────────────
    if (url.match(/\/clients\/[^/]+\/archive$/) && method === 'patch') {
      const id = url.split('/').at(-2)
      config.adapter = async () => {
        await delay(300)
        const idx = _clients.findIndex((c) => c.id === id)
        if (idx === -1) return ok(null, 404, config)
        _clients[idx] = { ..._clients[idx], isActive: false }
        return ok(_clients[idx], 200, config)
      }
      return config
    }

    if (url.match(/\/clients\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay()
        const client = _clients.find((c) => c.id === id) ?? null
        return ok(client, client ? 200 : 404, config)
      }
      return config
    }

    if (url.match(/\/clients\/[^/]+$/) && method === 'put') {
      const id = url.split('/').pop()
      config.adapter = async () => {
        await delay(400)
        const body = JSON.parse(config.data ?? '{}')
        const idx = _clients.findIndex((c) => c.id === id)
        if (idx === -1) return ok(null, 404, config)
        _clients[idx] = { ..._clients[idx], ...body }
        return ok(_clients[idx], 200, config)
      }
      return config
    }

    if (url.includes('/clients') && method === 'post') {
      config.adapter = async () => {
        await delay(400)
        const body = JSON.parse(config.data ?? '{}')
        const newClient: Client = {
          id: crypto.randomUUID(),
          name: body.name,
          email: body.email,
          phone: body.phone,
          document: body.document,
          notes: body.notes,
          isActive: true,
          createdAt: new Date().toISOString(),
          totalLancamentos: 0,
        }
        _clients = [newClient, ..._clients]
        return ok(newClient, 201, config)
      }
      return config
    }

    if (url.includes('/clients') && method === 'get') {
      config.adapter = async () => {
        await delay()
        const onlyActive = config.params?.onlyActive !== false
        const result = onlyActive ? _clients.filter((c) => c.isActive) : _clients
        return ok(result, 200, config)
      }
      return config
    }

    // ── Legado: Wallets ────────────────────────────────────────────────────
    if (url.match(/\/wallets\/currency\//)) {
      const currency = url.split('/').pop()
      const wallet = mockWallets.find((w) => w.currency === currency) ?? null
      config.adapter = async () => {
        await delay()
        return ok(wallet, wallet ? 200 : 404, config)
      }
    } else if (url.match(/\/wallets\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      const wallet = mockWallets.find((w) => w.id === id) ?? null
      config.adapter = async () => {
        await delay()
        return ok(wallet, wallet ? 200 : 404, config)
      }
    } else if (url.includes('/wallets') && method === 'get') {
      config.adapter = async () => {
        await delay()
        return ok(mockWallets, 200, config)
      }
    }

    // ── Legado: Assets ─────────────────────────────────────────────────────
    else if (url.match(/\/assets\/symbol\//)) {
      const symbol = url.split('/').pop()
      const asset = mockAssets.find((a) => a.symbol === symbol?.toUpperCase()) ?? null
      config.adapter = async () => {
        await delay()
        return ok(asset, asset ? 200 : 404, config)
      }
    } else if (url.match(/\/assets\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      const asset = mockAssets.find((a) => a.id === id) ?? null
      config.adapter = async () => {
        await delay()
        return ok(asset, asset ? 200 : 404, config)
      }
    } else if (url.includes('/assets') && method === 'get') {
      config.adapter = async () => {
        await delay()
        return ok(mockAssets, 200, config)
      }
    }

    // ── Legado: Positions ──────────────────────────────────────────────────
    else if (url.includes('/positions/summary')) {
      config.adapter = async () => {
        await delay()
        return ok(mockPortfolioSummary, 200, config)
      }
    } else if (url.match(/\/positions\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      const pos = mockPositions.find((p) => p.id === id) ?? null
      config.adapter = async () => {
        await delay()
        return ok(pos, pos ? 200 : 404, config)
      }
    } else if (url.includes('/positions') && method === 'get') {
      config.adapter = async () => {
        await delay()
        return ok(mockPositions, 200, config)
      }
    }

    // ── Legado: Transactions ───────────────────────────────────────────────
    else if (url.includes('/transactions/summary')) {
      config.adapter = async () => {
        await delay()
        return ok(mockTransactionsSummary, 200, config)
      }
    } else if (url.match(/\/transactions\/[^/]+$/) && method === 'get') {
      const id = url.split('/').pop()
      const tx = mockTransactions.find((t) => t.id === id) ?? null
      config.adapter = async () => {
        await delay()
        return ok(tx, tx ? 200 : 404, config)
      }
    } else if (url.includes('/transactions') && method === 'get') {
      config.adapter = async () => {
        await delay()
        return ok(mockTransactions, 200, config)
      }
    } else if (url.includes('/transactions') && method === 'post') {
      config.adapter = async () => {
        await delay(500)
        return ok(
          { id: crypto.randomUUID(), ...JSON.parse(config.data ?? '{}'), createdAt: new Date().toISOString() },
          201,
          config,
        )
      }
    }

    return config
  })
}
