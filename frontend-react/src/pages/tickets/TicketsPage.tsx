import { useEffect, useState } from 'react'
import { CircleAlert, Ticket } from 'lucide-react'

import { getTickets } from '../../services/ticketService'
import type { Ticket as TicketType } from '../../types/ticket'

interface TicketsPageProps {
  searchQuery: string
}

function TicketsPage({ searchQuery }: TicketsPageProps) {
  const [tickets, setTickets] = useState<TicketType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<
    'all' | TicketType['status']
  >('all')

  const [priorityFilter, setPriorityFilter] = useState<
    'all' | TicketType['priority']
  >('all')

  const [dateFilter, setDateFilter] = useState<
    'all' | 'today' | 'week' | 'month'
  >('all')

  useEffect(() => {
    async function loadTickets() {
      try {
        setLoading(true)
        setError(null)

        const data = await getTickets()
        setTickets(data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Une erreur est survenue lors du chargement.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadTickets()
  }, [])

  const isWithinDateFilter = (dateString: string) => {
    const ticketDate = new Date(dateString)
    const now = new Date()

    if (dateFilter === 'all') return true

    if (dateFilter === 'today') {
      return ticketDate.toDateString() === now.toDateString()
    }

    if (dateFilter === 'week') {
      const startOfWeek = new Date(now)
      const day = (now.getDay() + 6) % 7

      startOfWeek.setDate(now.getDate() - day)
      startOfWeek.setHours(0, 0, 0, 0)

      return ticketDate >= startOfWeek && ticketDate <= now
    }

    if (dateFilter === 'month') {
      return (
        ticketDate.getMonth() === now.getMonth() &&
        ticketDate.getFullYear() === now.getFullYear()
      )
    }

    return true
  }

  const filteredTickets = tickets.filter((ticket) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesDate = isWithinDateFilter(ticket.created_at)

    const matchesSearch =
      ticket.id.toLowerCase().includes(query) ||
      ticket.title.toLowerCase().includes(query) ||
      ticket.description.toLowerCase().includes(query)

    const matchesStatus =
      statusFilter === 'all' || ticket.status === statusFilter

    const matchesPriority =
      priorityFilter === 'all' || ticket.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority && matchesDate
  })

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Bienvenue dans la gestion des tickets</h2>
          <p>Consultez et suivez toutes les demandes de support.</p>
        </div>


        <span>
          {filteredTickets.length} résultat(s) sur {tickets.length} ticket(s)
        </span>
      </div>
      <div className="ticket-filters">
        <div className="filter-group">
          <label htmlFor="status-filter">Statut</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as typeof statusFilter)
            }
          >
            <option value="all">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="open">Ouverts</option>
            <option value="in_progress">En cours</option>
            <option value="resolved">Résolus</option>
          </select>
        </div>


        <div className="filter-group">
          <label htmlFor="priority-filter">Priorité</label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value as typeof priorityFilter)
            }
          >
            <option value="all">Toutes les priorités</option>
            <option value="low">Faible</option>
            <option value="medium">Moyenne</option>
            <option value="high">Élevée</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="date-filter">Date de création</label>
          <select
            id="date-filter"
            value={dateFilter}
            onChange={(event) =>
              setDateFilter(event.target.value as typeof dateFilter)
            }
          >
            <option value="all">Toutes les dates</option>
            <option value="today">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
          </select>
        </div>

        <button
          type="button"
          className="clear-filters-button"
          onClick={() => {
            setStatusFilter('all')
            setPriorityFilter('all')
            setDateFilter('all')
          }}
        >
          Effacer les filtres
        </button>
      </div>


      {loading ? (
        <div className="empty-state">
          <p>Chargement des tickets...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <CircleAlert size={30} />
          <h3>Impossible de charger les tickets</h3>
          <p>{error}</p>
        </div>
      ) : filteredTickets.length === 0 ? (
        <div className="empty-state">
          <Ticket size={30} />
          <h3>
            {searchQuery.trim()
              ? 'Aucun ticket correspondant'
              : 'Aucun ticket enregistré'}
          </h3>
          <p>
            {searchQuery.trim()
              ? 'Essayez avec un autre identifiant, titre ou description.'
              : 'Les tickets créés apparaîtront ici.'}
          </p>
        </div>
      ) : (
        <div className="tickets-list">
          <table className="tickets-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Description</th>
                <th>Priorité</th>
                <th>Statut</th>
                <th>Date de création</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>
                    <span className="ticket-reference">#{ticket.id}</span>
                    <strong className="ticket-title">{ticket.title}</strong>
                  </td>

                  <td>
                    <span className="ticket-description">
                      {ticket.description}
                    </span>
                  </td>

                  <td>
                    <span className={`priority-badge priority-${ticket.priority}`}>
                      {ticket.priority === 'low'
                        ? 'Faible'
                        : ticket.priority === 'medium'
                          ? 'Moyenne'
                          : 'Élevée'}
                    </span>
                  </td>

                  <td>
                    <span className={`status-badge status-${ticket.status}`}>
                      {ticket.status === 'open'
                        ? 'Ouvert'
                        : ticket.status === 'in_progress'
                          ? 'En cours'
                          : 'Résolu'}
                    </span>
                  </td>

                  <td className="ticket-date">
                    {new Date(ticket.created_at).toLocaleDateString('fr-FR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TicketsPage