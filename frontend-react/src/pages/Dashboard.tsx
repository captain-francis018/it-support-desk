
import { useEffect, useState } from 'react'
import {
  Clock3,
  CircleAlert,
  CheckCircle2,
  Ticket,
} from 'lucide-react'

import { getTickets } from '../services/ticketService'
import type { Ticket as TicketType } from '../types/ticket'
import CreateTicketModal from '../components/tickets/CreateTicketModal'
import { useAuth } from '../contexts/AuthContext'
function Dashboard() {
  const { user } = useAuth()
  const isClient = user?.role === 'client'
  // Stockage des tickets reçus depuis l'API
  const [tickets, setTickets] = useState<TicketType[]>([])

  // État du chargement
  const [loading, setLoading] = useState(true)

  // Gestion des erreurs
  const [error, setError] = useState<string | null>(null)

  const [showCreateModal, setShowCreateModal] = useState(false)

  // Récupération des tickets au chargement du composant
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
            : 'Une erreur inconnue est survenue',
        )
      } finally {
        setLoading(false)
      }
    }

    loadTickets()
  }, [])

  // Gestion du nouveau ticket
  function handleTicketCreated(newTicket: TicketType) {
    setTickets((currentTickets) => [newTicket, ...currentTickets])
  }


  // Calcul des statistiques à partir des données réelles
  const statistics = [
    {
      label: 'Total des tickets',
      value: tickets.length,
      detail: 'Tous les tickets enregistrés',
      icon: Ticket,
      color: 'blue',
    },
    {
      label: 'En attente',
      value: tickets.filter((ticket) => ticket.status === 'pending').length,
      detail: 'En attente de prise en charge',
      icon: CircleAlert,
      color: 'orange',
    },
    {
      label: 'Tickets ouverts',
      value: tickets.filter((ticket) => ticket.status === 'open').length,
      detail: 'Pris en charge par un technicien',
      icon: CircleAlert,
      color: 'blue',
    },
    {
      label: 'En cours',
      value: tickets.filter((ticket) => ticket.status === 'in_progress').length,
      detail: 'Traitement en cours',
      icon: Clock3,
      color: 'purple',
    },
    {
      label: 'Résolus',
      value: tickets.filter((ticket) => ticket.status === 'resolved').length,
      detail: 'Tickets clôturés',
      icon: CheckCircle2,
      color: 'green',
    },
  ]

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Bonjour, bienvenue !</h2>
          <p>Voici un aperçu de votre activité support informatique.</p>
          {isClient && showCreateModal && (
            <CreateTicketModal
              onClose={() => setShowCreateModal(false)}
              onCreated={handleTicketCreated}
            />
          )}
        </div>

        {isClient && (
          <button
            className="primary-button"
            onClick={() => setShowCreateModal(true)}
          >
            + Nouveau ticket
          </button>
        )}
      </div>

      <section className="statistics-grid">
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <article className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <p>{stat.label}</p>

              <div className="stat-content">
                <strong>{loading ? '...' : stat.value}</strong>
                <span>{stat.detail}</span>
              </div>
            </article>
          )
        })}
      </section>

      <section className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Tickets récents</h2>
            <p>Suivez les dernières demandes de support.</p>
          </div>

          <button className="secondary-button">
            Voir tous les tickets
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
        ) : tickets.length === 0 ? (
          <div className="empty-state">
            <Ticket size={30} />
            <h3>Aucun ticket enregistré</h3>
            <p>Les nouvelles demandes apparaîtront ici.</p>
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
                {tickets.slice(0, 5).map((ticket) => (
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
                        {ticket.status === 'pending'
                          ? 'En attente'
                          : ticket.status === 'open'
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
      </section>
    </div>
  )
}

export default Dashboard