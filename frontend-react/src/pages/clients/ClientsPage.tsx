import { useEffect, useState } from 'react'
import { CircleAlert, Search, Users } from 'lucide-react'

import { getClients } from '../../services/clientService'
import type { Client } from '../../types/client'

function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadClients() {
      try {
        setLoading(true)
        setError(null)

        const data = await getClients()
        setClients(data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Impossible de charger les clients.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadClients()
  }, [])

  const filteredClients = clients.filter((client) => {
    const query = searchQuery.trim().toLowerCase()

    return (
      client.full_name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    )
  })

  return (
    <div className="dashboard clients-page">
      <div className="welcome-section">
        <div>
          <h2>Gestion des clients</h2>
          <p>Consultez les comptes clients enregistrés dans SupportDesk.</p>
        </div>

        <span>
          {filteredClients.length} résultat(s) sur {clients.length} client(s)
        </span>
      </div>

      <div className="clients-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Rechercher par nom ou adresse e-mail..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      {loading ? (
        <div className="empty-state">
          <p>Chargement des clients...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <CircleAlert size={30} />
          <h3>Impossible de charger les clients</h3>
          <p>{error}</p>
        </div>
      ) : filteredClients.length === 0 ? (
        <div className="empty-state">
          <Users size={30} />
          <h3>
            {searchQuery.trim()
              ? 'Aucun client correspondant'
              : 'Aucun client enregistré'}
          </h3>
          <p>
            {searchQuery.trim()
              ? 'Essayez un autre nom ou une autre adresse e-mail.'
              : 'Les clients enregistrés apparaîtront ici.'}
          </p>
        </div>
      ) : (
        <div className="clients-list">
          <table className="clients-table">
            <thead>
              <tr>
                <th>Identifiant</th>
                <th>Nom complet</th>
                <th>Adresse e-mail</th>
                <th>Date d'inscription</th>
              </tr>
            </thead>

            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id}>
                  <td>
                    <span className="client-reference">#{client.id}</span>
                  </td>
                  <td>
                    <strong>{client.full_name}</strong>
                  </td>
                  <td>{client.email}</td>
                  <td className="client-date">
                    {new Date(client.created_at).toLocaleDateString('fr-FR')}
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

export default ClientsPage
