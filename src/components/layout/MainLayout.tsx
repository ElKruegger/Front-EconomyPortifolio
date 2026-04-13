import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--ep-bg)' }}>
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header />
        <main
          className="flex-1 overflow-y-auto p-6"
          style={{ background: 'var(--ep-bg)' }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
