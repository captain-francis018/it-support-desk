
import {
  LayoutDashboard,
  Ticket,
  Users,
  ChartNoAxesCombined,
  Settings,
  Headset,
  LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const navigation = [
  { label: "Vue d'ensemble", icon: LayoutDashboard, path: '/' },
  { label: 'Tickets', icon: Ticket, path: '/tickets' },
  {
    label: 'Clients',
    icon: Users,
    path: '/clients',
    allowedRoles: ['technician', 'admin'],
  },
  {
  label: 'Rapports',
  icon: ChartNoAxesCombined,
  path: '/reports',
  allowedRoles: ['technician', 'admin'],
},
  { label: 'Paramètres', icon: Settings, path: '/settings' },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const visibleNavigation = navigation.filter(
  (item) =>
    !item.allowedRoles || item.allowedRoles.includes(user?.role ?? ''),
)

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Erreur lors de la déconnexion :', error)
    }
  }

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Headset size={23} />
        </div>
        <div>
          <h2>SupportDesk</h2>
          <span>IT SERVICE MANAGEMENT</span>
        </div>
      </div>

      <div className="sidebar-section-label">MENU PRINCIPAL</div>

      <nav className="sidebar-navigation">
        {visibleNavigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              to={item.path}
              key={item.label}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="support-card">
          <Headset size={21} />
          <div>
            <strong>Besoin d'aide ?</strong>
            <span>Contacter le support</span>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
