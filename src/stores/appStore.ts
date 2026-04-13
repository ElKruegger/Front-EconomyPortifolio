import { create } from 'zustand'

type Theme = 'light' | 'dark'

interface AppStore {
  sidebarOpen: boolean
  theme: Theme
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('ep-theme', theme)
}

const savedTheme = (localStorage.getItem('ep-theme') as Theme | null) ?? 'light'
applyTheme(savedTheme)

export const useAppStore = create<AppStore>()((set) => ({
  sidebarOpen: true,
  theme: savedTheme,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  setTheme: (theme) => {
    applyTheme(theme)
    set({ theme })
  },

  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === 'light' ? 'dark' : 'light'
      applyTheme(next)
      return { theme: next }
    }),
}))
