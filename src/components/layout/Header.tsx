import { useAuthStore } from '../../stores/authStore'
import { Button } from '../ui/Button'

export function Header() {
  const { isAuthenticated, user, logout } = useAuthStore()

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-800 dark:bg-gray-900">
      <div>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Portfolio Economy
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {user?.name ?? 'Usuário'}
            </span>
            <Button variant="ghost" size="sm" onClick={logout}>
              Sair
            </Button>
          </>
        ) : (
          <span className="text-sm text-gray-500">Não autenticado</span>
        )}
      </div>
    </header>
  )
}
