
import {
  LayoutDashboard,
  Ticket,
  Users,
  ChartNoAxesCombined,
  Settings,
  Headset,
  LogOut,
} from 'lucide-react'

const navigation = [
  { label: "Vue d'ensemble", icon: LayoutDashboard },
  { label: 'Tickets', icon: Ticket },
  { label: 'Clients', icon: Users },
  { label: 'Rapports', icon: ChartNoAxesCombined },
  { label: 'Paramètres', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="sidebar">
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
        {navigation.map((item, index) => {
          const Icon = item.icon

          return (
            <a
              href="#"
              key={item.label}
              className={`nav-item ${index === 0 ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </a>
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
