import { User, Mail, Shield, LogOut } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

function SettingsPage() {
  const { user, logout } = useAuth()

  if (!user) {
    return <div className="empty-state">Aucun utilisateur connecté.</div>
  }

  const roleLabels = {
    client: 'Client',
    technician: 'Technicien',
    admin: 'Administrateur',
  }

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Paramètres</h2>
          <p>Gérez les informations de votre compte.</p>
        </div>
        <User size={30} />
      </div>

      <section className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Mon profil</h2>
            <p>Informations de votre compte utilisateur.</p>
          </div>
        </div>

        <div className="profile-info">
          <strong>{user.full_name}</strong>
          <span>Informations du compte</span>
        </div>

        <div className="form-group">
          <label>Nom complet</label>
          <input type="text" value={user.full_name} readOnly />
        </div>

        <div className="form-group">
          <label>Adresse e-mail</label>
          <div>
            <Mail size={16} />
            <input type="email" value={user.email} readOnly />
          </div>
        </div>

        <div className="form-group">
          <label>Rôle</label>
          <div>
            <Shield size={16} />
            <input
              type="text"
              value={roleLabels[user.role]}
              readOnly
            />
          </div>
        </div>
      </section>

      <section className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Session</h2>
            <p>Gérez votre connexion à l'application.</p>
          </div>
        </div>

        <button
          className="secondary-button"
          onClick={logout}
        >
          <LogOut size={16} />
          Se déconnecter
        </button>
      </section>
    </div>
  )
}

export default SettingsPage
