import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui'
import { useWallets } from '../../hooks/useWallet'
import { formatCurrency } from '../../lib/utils'

export function DashboardPage() {
  const { data: wallets, isLoading } = useWallets()

  const totalBalance = wallets?.reduce((sum, w) => sum + w.balance, 0) ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Visão geral do seu portfólio econômico
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Saldo Total</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="h-8 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            ) : (
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(totalBalance)}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-1">Todas as carteiras</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Carteiras</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{wallets?.length ?? 0}</p>
            <p className="text-xs text-gray-500 mt-1">
              {wallets?.map((w) => w.currency).join(', ') || 'Nenhuma carteira'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Posições Ativas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">—</p>
            <p className="text-xs text-gray-500 mt-1">Selecione uma carteira para ver</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Evolução do Patrimônio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center text-gray-400">
            Gráfico será exibido aqui (Recharts)
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
