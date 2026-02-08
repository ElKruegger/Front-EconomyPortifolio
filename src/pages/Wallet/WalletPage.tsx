import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui'
import { useWallets } from '../../hooks/useWallet'
import { formatCurrency } from '../../lib/utils'

export function WalletPage() {
  const { data: wallets, isLoading, error } = useWallets()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Carteira</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Gerencie seus investimentos e acompanhe seu portfólio
        </p>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900" />
          ))}
        </div>
      )}

      {error && (
        <Card>
          <CardContent>
            <p className="text-sm text-red-500">Erro ao carregar carteiras. Tente novamente.</p>
          </CardContent>
        </Card>
      )}

      {wallets && wallets.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {wallets.map((wallet) => (
            <Card key={wallet.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Carteira {wallet.currency}</CardTitle>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                    {wallet.currency}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {formatCurrency(wallet.balance)}
                </p>
                <p className="mt-1 text-xs text-gray-500">Saldo disponível</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        !isLoading && (
          <Card>
            <CardContent>
              <div className="flex h-32 items-center justify-center text-gray-400">
                Nenhuma carteira encontrada.
              </div>
            </CardContent>
          </Card>
        )
      )}
    </div>
  )
}
