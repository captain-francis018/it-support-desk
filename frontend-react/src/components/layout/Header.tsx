
import { Search, Bell, ChevronDown } from 'lucide-react'

function Header() {
  return (
    <header className="app-header">
      <div className="header-title">
        <span>Espace de travail</span>
        <h1>Vue d'ensemble</h1>
      </div>

      <div className="header-actions">
        <label className="search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Rechercher..."
          />
          <kbd>⌘ K</kbd>
        </label>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <button className="profile-button">
          <div className="avatar">AD</div>
          <div className="profile-info">
            <strong>Administrateur</strong>
            <span>Équipe informatique</span>
          </div>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  )
}

export default Header