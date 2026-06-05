import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import { initials } from '../data.js'
import { IconDashboard, IconClients, IconTasks, IconLogout } from '../icons.jsx'

const navItems = [
  { to: '/app', label: 'Dashboard', end: true, icon: IconDashboard },
  { to: '/app/clienti', label: 'Clienti', icon: IconClients },
  { to: '/app/attivita', label: 'Attività', icon: IconTasks },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark">G</span> Galdieri Rent
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, label, end, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              <Icon className="nav-icon" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">v0.1 · demo</div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-user">
            <span className="avatar" aria-hidden="true">
              {initials(user?.name ?? '?')}
            </span>
            <span className="topbar-meta">
              <span className="topbar-name">{user?.name}</span>
              <span className="topbar-email">{user?.email}</span>
            </span>
          </div>
          <button className="btn btn-ghost btn-logout" onClick={handleLogout}>
            <IconLogout className="nav-icon" aria-hidden="true" />
            <span>Esci</span>
          </button>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
