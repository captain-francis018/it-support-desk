import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'

import type { User } from '../types/user'
import {
  getCurrentUser,
  getCsrfToken,
  login as loginService,
  logout as logoutService,
} from '../services/authService'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  logout: () => Promise<void>
  login: (email: string, password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function initializeAuth() {
      try {
        await getCsrfToken()
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        console.error('Erreur de vérification de session :', error)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()
  }, [])

  async function login(email: string, password: string) {
    const authenticatedUser = await loginService(email, password)
    setUser(authenticatedUser)
  }
  async function logout() {
    await logoutService()
    setUser(null)
    await getCsrfToken()
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }

  return context
}
