import type { Client } from '../types/client'

const API_BASE_URL = '/api'

// Récupérer la liste des clients
export async function getClients(): Promise<Client[]> {
  const response = await fetch(`${API_BASE_URL}/clients`, {
    credentials: 'include',
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.error || `Erreur HTTP ${response.status}`)
  }

  return data as Client[]
}
