import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui'
import { useAssets } from '../../hooks/useAssets'
import { formatCurrency } from '../../lib/utils'

export function AssetsPage() {
  const { data: assets, isLoading, error } = useAssets()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Ativos</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Explore e pesquise ativos disponíveis no mercado
        </p>
      </div>

      {isLoading && (
        <Card>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card>
          <CardContent>
            <p className="text-sm text-red-500">Erro ao carregar ativos. Tente novamente.</p>
          </CardContent>
        </Card>
      )}

      {assets && assets.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Lista de Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="pb-3 font-medium text-gray-500">Símbolo</th>
                    <th className="pb-3 font-medium text-gray-500">Nome</th>
                    <th className="pb-3 font-medium text-gray-500">Tipo</th>
                    <th className="pb-3 font-medium text-gray-500">Moeda</th>
                    <th className="pb-3 text-right font-medium text-gray-500">Preço Atual</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr
                      key={asset.id}
                      className="border-b border-gray-100 last:border-0 dark:border-gray-800"
                    >
                      <td className="py-3 font-medium text-gray-900 dark:text-gray-100">
                        {asset.symbol}
                      </td>
                      <td className="py-3 text-gray-700 dark:text-gray-300">{asset.name}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                          {asset.type}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500">{asset.currency}</td>
                      <td className="py-3 text-right font-medium text-gray-900 dark:text-gray-100">
                        {formatCurrency(asset.currentPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ) : (
        !isLoading && (
          <Card>
            <CardContent>
              <div className="flex h-32 items-center justify-center text-gray-400">
                Nenhum ativo disponível.
              </div>
            </CardContent>
          </Card>
        )
      )}
    </div>
  )
}
