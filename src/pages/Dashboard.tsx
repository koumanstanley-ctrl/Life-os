import { useMemo } from 'react'
import {
  CheckSquare, Target, CalendarDays, Activity,
  ArrowUpRight, Sparkles
} from 'lucide-react'
import { loadData } from '../lib/storage'

type Item = {
  id: string
  title: string
  completed?: boolean
  date?: string
}

type Props = {
  onNavigate: (page: string) => void
}

export default function Dashboard({ onNavigate }: Props) {
  const tasks = loadData<Item[]>('tasks', [])
  const goals = loadData<Item[]>('goals', [])
  const events = loadData<Item[]>('calendar', [])
  const sports = loadData<Item[]>('sports', [])

  const completedTasks = tasks.filter((task) => task.completed).length

  const today = useMemo(
    () => new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
    []
  )

  const cards = [
    {
      label: 'Tâches',
      value: tasks.length,
      icon: CheckSquare,
      page: 'tasks',
    },
    {
      label: 'Objectifs',
      value: goals.length,
      icon: Target,
      page: 'goals',
    },
    {
      label: 'Événements',
      value: events.length,
      icon: CalendarDays,
      page: 'calendar',
    },
    {
      label: 'Séances sportives',
      value: sports.length,
      icon: Activity,
      page: 'sports',
    },
  ]

  return (
    <section className="dashboard">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">VOTRE ESPACE PERSONNEL</span>
          <h1>Bonjour, bienvenue sur Life OS.</h1>
          <p className="today-date">{today}</p>
        </div>
        <div className="welcome-symbol">
          <Sparkles size={25} />
        </div>
      </div>

      <div className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">VOTRE SYSTÈME PERSONNEL</span>
          <h2>Chaque jour est une nouvelle occasion de progresser.</h2>
          <p>
            Centralise tes activités, organise tes priorités
            et garde une vision claire de tes objectifs.
          </p>
          <button
            className="hero-button"
            onClick={() => onNavigate('tasks')}
          >
            Organiser ma journée
            <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="hero-decoration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">L</div>
        </div>
      </div>

      <div className="section-title-row">
        <div>
          <span className="eyebrow">VUE D'ENSEMBLE</span>
          <h2>Mon activité</h2>
        </div>
      </div>

      <div className="overview-grid">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <button
              className="overview-card"
              key={card.page}
              onClick={() => onNavigate(card.page)}
            >
              <span className="overview-icon"><Icon size={19} /></span>
              <span className="overview-label">{card.label}</span>
              <strong>{card.value}</strong>
              <span className="overview-link">Ouvrir <ArrowUpRight size={14} /></span>
            </button>
          )
        })}
      </div>

      <div className="dashboard-bottom-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PRODUCTIVITÉ</span>
              <h2>Mes tâches</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate('tasks')}>
              Voir tout
            </button>
          </div>

          <div className="progress-line">
            <div
              className="progress-fill"
              style={{
                width: tasks.length
                  ? `${(completedTasks / tasks.length) * 100}%`
                  : '0%',
              }}
            />
          </div>

          <p className="muted-text">
            {completedTasks} tâche(s) terminée(s) sur {tasks.length}
          </p>

          {tasks.slice(0, 3).map((task) => (
            <div className="mini-item" key={task.id}>
              <span className={task.completed ? 'mini-dot done' : 'mini-dot'} />
              <span>{task.title}</span>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="empty-hint">Tes tâches apparaîtront ici.</p>
          )}
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">ASSISTANCE</span>
              <h2>LIFE AI</h2>
            </div>
            <Sparkles size={20} />
          </div>
          <p className="ai-description">
            Ton espace d'assistance pour réfléchir, organiser
            et avancer dans tes projets.
          </p>
          <button className="secondary-button" onClick={() => onNavigate('ai')}>
            Ouvrir LIFE AI <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
