import type { User } from '../types/user'

const API_BASE_URL = '/api'

let csrfToken: string | null = null

export async function getCsrfToken(): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/auth/csrf-token`, {
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Impossible de récupérer le jeton CSRF')
  }

  const data = await response.json()

  const token: string = data.csrfToken

csrfToken = token

return token
}

export async function getCurrentUser(): Promise<User | null> {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    credentials: 'include',
  })

  if (response.status === 401) {
    return null
  }

  if (!response.ok) {
    throw new Error('Impossible de vérifier la session')
  }

  const data = await response.json()

  return data.user as User
}

export async function login(
  email: string,
  password: string,
): Promise<User> {
  if (!csrfToken) {
    await getCsrfToken()
  }

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken!,
    },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Échec de la connexion')
  }

  csrfToken = data.csrfToken

  return data.user as User
}

export async function logout(): Promise<void> {
  if (!csrfToken) {
    throw new Error('Jeton CSRF indisponible')
  }

  const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'X-CSRF-Token': csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error('Échec de la déconnexion')
  }

  csrfToken = null
}