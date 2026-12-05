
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

const navigation = [
  { label: "Vue d'ensemble", icon: LayoutDashboard, path: '/' },
  { label: 'Tickets', icon: Ticket, path: '/tickets' },
  { label: 'Clients', icon: Users, path: '/clients' },
  { label: 'Rapports', icon: ChartNoAxesCombined, path: '/reports' },
  { label: 'Paramètres', icon: Settings, path: '/settings' },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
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
        {navigation.map((item) => {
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

        <button className="logout-button">
          <LogOut size={18} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
