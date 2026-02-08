import { Link } from 'react-router-dom'
import { Button } from '../../components/ui'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-950">
      <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-700">404</h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
        Página não encontrada
      </p>
      <p className="mt-1 text-sm text-gray-500">
        A página que você está procurando não existe ou foi removida.
      </p>
      <Link to="/" className="mt-6">
        <Button>Voltar ao Dashboard</Button>
      </Link>
    </div>
  )
}
