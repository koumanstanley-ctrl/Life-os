import { useState } from 'react'
import {
  LayoutDashboard, CheckSquare, CalendarDays, BookOpen,
  Dumbbell, Target, Repeat, Clock3, BarChart3, Bot,
  UserCircle, Menu, X
} from 'lucide-react'

import Dashboard from './pages/Dashboard'
import ModulePage from './components/ModulePage'
import LifeAI from './pages/LifeAI'
import Profile from './pages/Profile'

const modules = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'tasks', label: 'Tâches', icon: CheckSquare },
  { id: 'calendar', label: 'Calendrier', icon: CalendarDays },
  { id: 'studies', label: 'Études', icon: BookOpen },
  { id: 'sports', label: 'Sports', icon: Dumbbell },
  { id: 'goals', label: 'Objectifs', icon: Target },
  { id: 'habits', label: 'Habitudes', icon: Repeat },
  { id: 'screen', label: "Temps d'écran", icon: Clock3 },
  { id: 'stats', label: 'Statistiques', icon: BarChart3 },
  { id: 'ai', label: 'LIFE AI', icon: Bot },
  { id: 'profile', label: 'Profil', icon: UserCircle },
]

export default function App() {
  const [active, setActive] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const current = modules.find((item) => item.id === active) ?? modules[0]
  const Icon = current.icon

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">L</div>
          <div>
            <strong>Life OS</strong>
            <span>PERSONAL OPERATING SYSTEM</span>
          </div>
        </div>

        <div className="nav-caption">ESPACE PERSONNEL</div>

        <nav>
          {modules.map((item) => {
            const ItemIcon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActive(item.id)
                  setMenuOpen(false)
                }}
              >
                <ItemIcon size={18} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <span>Life OS · Espace privé</span>
          <span>Organise. Progresse. Réussis.</span>
        </div>
      </aside>

      {menuOpen && (
        <button className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className="breadcrumb">LIFE OS <span>/</span> {current.label.toUpperCase()}</div>
          <div className="topbar-status"><span /> SYSTÈME PERSONNEL</div>
        </header>

        <div className="page-content">
          {active === 'dashboard' && <Dashboard onNavigate={setActive} />}
          {['tasks', 'calendar', 'studies', 'sports', 'goals', 'habits', 'screen', 'stats'].includes(active) && (
            <ModulePage moduleId={active} />
          )}
          {active === 'ai' && <LifeAI />}
          {active === 'profile' && <Profile />}
        </div>
      </main>
    </div>
  )
}
