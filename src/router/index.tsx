import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '../components/layout'
import { ProtectedRoute } from '../components/auth'
import { DashboardPage } from '../pages/Dashboard'
import { LoginPage } from '../pages/Auth'
import { FinancialEntriesPage } from '../pages/FinancialEntries'
import { ClientsPage } from '../pages/Clients'
import { WalletPage } from '../pages/Wallet'
import { TransactionsPage } from '../pages/Transactions'
import { PositionsPage } from '../pages/Positions'
import { AssetsPage } from '../pages/Assets'
import { NotFoundPage } from '../pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'lancamentos', element: <FinancialEntriesPage /> },
          { path: 'clientes', element: <ClientsPage /> },
          { path: 'carteira', element: <WalletPage /> },
          { path: 'transacoes', element: <TransactionsPage /> },
          { path: 'posicoes', element: <PositionsPage /> },
          { path: 'ativos', element: <AssetsPage /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
