
import type { Ticket, TicketPriority } from '../types/ticket'
import { getCsrfToken } from './authService'

const API_BASE_URL = '/api'

// Récupérer tous les tickets
export async function getTickets(): Promise<Ticket[]> {
  const response = await fetch(`${API_BASE_URL}/tickets`)

  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`)
  }

  return response.json() as Promise<Ticket[]>
}

// Structure des données nécessaires à la création
export interface CreateTicketInput {
  title: string
  description: string
  priority: TicketPriority
}

// Créer un nouveau ticket
export async function createTicket(
  ticket: CreateTicketInput,
): Promise<Ticket> {

  const token = await getCsrfToken()

  const response = await fetch(`${API_BASE_URL}/tickets`, {
    method: 'POST',
    credentials: 'include',

    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': token,
    },

    body: JSON.stringify(ticket),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || `Erreur HTTP ${response.status}`)
  }

  return data as Ticket
}
