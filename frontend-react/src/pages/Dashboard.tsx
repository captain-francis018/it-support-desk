
import { Clock3, CircleAlert, CheckCircle2, Ticket } from 'lucide-react'

const statistics = [
  {
    label: 'Total des tickets',
    value: '128',
    detail: 'Tous les tickets enregistrés',
    icon: Ticket,
    color: 'blue',
  },
  {
    label: 'Tickets ouverts',
    value: '24',
    detail: 'En attente de traitement',
    icon: CircleAlert,
    color: 'orange',
  },
  {
    label: 'En cours',
    value: '18',
    detail: 'Pris en charge',
    icon: Clock3,
    color: 'purple',
  },
  {
    label: 'Résolus',
    value: '86',
    detail: 'Tickets clôturés',
    icon: CheckCircle2,
    color: 'green',
  },
]

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Bonjour, bienvenue !</h2>
          <p>Voici un aperçu de votre activité support informatique.</p>
        </div>

        <button className="primary-button">
          + Nouveau ticket
        </button>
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
              <strong>{stat.value}</strong>
              <span>{stat.detail}</span>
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

        <div className="empty-state">
          <Ticket size={30} />
          <h3>La liste des tickets arrivera ici</h3>
          <p>Nous connecterons cette section à notre API dans une prochaine étape.</p>
        </div>
      </section>
    </div>
  )
}

export default Dashboard