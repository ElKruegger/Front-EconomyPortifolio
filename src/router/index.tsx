import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '../components/layout'
import { ProtectedRoute } from '../components/auth'
import { DashboardPage } from '../pages/Dashboard'
import { LoginPage } from '../pages/Auth'
import { WalletPage } from '../pages/Wallet'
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
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: 'wallet',
            element: <WalletPage />,
          },
          {
            path: 'assets',
            element: <AssetsPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
