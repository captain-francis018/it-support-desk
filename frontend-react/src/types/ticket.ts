export type TicketPriority = 'low' | 'medium' | 'high'

export type TicketStatus = 'pending' | 'open' | 'in_progress' | 'resolved'

export interface Ticket {
  id: string
  title: string
  description: string
  priority: TicketPriority
  status: TicketStatus
  created_at: string
}