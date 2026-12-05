import { Search, Bell, ChevronDown, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

interface HeaderProps {

  onMenuClick: () => void
  searchQuery: string
  onSearchChange: (value: string) => void
}


function Header({
  onMenuClick,
  searchQuery,
  onSearchChange,
}: HeaderProps) {

  const location = useLocation()

  const pageTitle =
    location.pathname === '/tickets'
      ? 'Gestion des tickets'
      : "Vue d'ensemble"

  return (
    <header className="app-header">
      <button
        className="menu-toggle"
        onClick={onMenuClick}
        aria-label="Ouvrir le menu"
      >
        <Menu size={22} />
      </button>

      <div className="header-title">
        <span>Espace de travail</span>
        <h1>{pageTitle}</h1>
      </div>

      <div className="header-actions">
        <label className="search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Rechercher un ticket..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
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