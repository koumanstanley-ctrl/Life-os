import { useState } from 'react'
import { Plus, Trash2, Check, CalendarDays } from 'lucide-react'
import { loadData, saveData, createId } from '../lib/storage'

type ModuleItem = {
  id: string
  title: string
  date: string
  completed: boolean
  createdAt: string
}

type Props = {
  moduleId: string
}

const configurations: Record<string, {
  title: string
  subtitle: string
  placeholder: string
  storageKey: string
}> = {
  tasks: {
    title: 'Mes tâches',
    subtitle: 'Organise tes priorités et avance efficacement.',
    placeholder: 'Ajouter une nouvelle tâche...',
    storageKey: 'tasks',
  },
  calendar: {
    title: 'Mon calendrier',
    subtitle: 'Planifie les événements importants.',
    placeholder: 'Nom de l’événement...',
    storageKey: 'calendar',
  },
  studies: {
    title: 'Mes études',
    subtitle: 'Organise tes cours et ton travail scolaire.',
    placeholder: 'Ajouter un cours ou une activité...',
    storageKey: 'studies',
  },
  sports: {
    title: 'Mes activités sportives',
    subtitle: 'Planifie tes séances et suis ta progression.',
    placeholder: 'Nom de la séance sportive...',
    storageKey: 'sports',
  },
  goals: {
    title: 'Mes objectifs',
    subtitle: 'Transforme tes ambitions en actions concrètes.',
    placeholder: 'Ajouter un objectif...',
    storageKey: 'goals',
  },
  habits: {
    title: 'Mes habitudes',
    subtitle: 'Construis progressivement de bonnes habitudes.',
    placeholder: 'Ajouter une habitude...',
    storageKey: 'habits',
  },
  screen: {
    title: 'Temps d’écran',
    subtitle: 'Note et observe ton utilisation des écrans.',
    placeholder: 'Activité ou application utilisée...',
    storageKey: 'screen',
  },
}

export default function ModulePage({ moduleId }: Props) {
  const config = configurations[moduleId]

  const [items, setItems] = useState<ModuleItem[]>(() =>
    loadData<ModuleItem[]>(config?.storageKey ?? moduleId, [])
  )

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')

  if (moduleId === 'stats') {
    const keys = [
      'tasks',
      'calendar',
      'studies',
      'sports',
      'goals',
      'habits',
      'screen',
    ]

    const total = keys.reduce((sum, key) => {
      return sum + loadData<ModuleItem[]>(key, []).length
    }, 0)

    const completed = loadData<ModuleItem[]>('tasks', [])
      .filter((item) => item.completed).length

    return (
      <section className="module-page">
        <div className="module-heading">
          <span className="eyebrow">ANALYSE PERSONNELLE</span>
          <h1>Statistiques</h1>
          <p>Observe tes activités et ta progression.</p>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <span>Éléments enregistrés</span>
            <strong>{total}</strong>
          </article>
          <article className="stat-card">
            <span>Tâches terminées</span>
            <strong>{completed}</strong>
          </article>
        </div>
      </section>
    )
  }

  if (!config) {
    return <p>Module introuvable.</p>
  }

  function addItem() {
    if (!title.trim()) return

    const newItem: ModuleItem = {
      id: createId(),
      title: title.trim(),
      date,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    const updated = [newItem, ...items]
    setItems(updated)
    saveData(config.storageKey, updated)
    setTitle('')
    setDate('')
  }

  function toggleItem(id: string) {
    const updated = items.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    )

    setItems(updated)
    saveData(config.storageKey, updated)
  }

  function deleteItem(id: string) {
    const updated = items.filter((item) => item.id !== id)
    setItems(updated)
    saveData(config.storageKey, updated)
  }

  return (
    <section className="module-page">
      <div className="module-heading">
        <span className="eyebrow">ESPACE PERSONNEL</span>
        <h1>{config.title}</h1>
        <p>{config.subtitle}</p>
      </div>

      <div className="module-form">
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder={config.placeholder}
          onKeyDown={(event) => {
            if (event.key === 'Enter') addItem()
          }}
        />

        <div className="module-form-bottom">
          <label className="date-field">
            <CalendarDays size={16} />
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>

          <button className="primary-button" onClick={addItem}>
            <Plus size={17} />
            Ajouter
          </button>
        </div>
      </div>

      <div className="module-list-heading">
        <h2>Mes éléments</h2>
        <span>{items.length} élément(s)</span>
      </div>

      <div className="module-list">
        {items.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={30} />
            <strong>Aucun élément pour le moment</strong>
            <p>Ajoute ton premier élément pour commencer.</p>
          </div>
        ) : (
          items.map((item) => (
            <article className="module-item" key={item.id}>
              <button
                className={`complete-button ${item.completed ? 'completed' : ''}`}
                onClick={() => toggleItem(item.id)}
                aria-label="Changer le statut"
              >
                <Check size={16} />
              </button>

              <div className="module-item-content">
                <strong className={item.completed ? 'item-done' : ''}>
                  {item.title}
                </strong>
                {item.date && <span>{item.date}</span>}
              </div>

              <button
                className="delete-button"
                onClick={() => deleteItem(item.id)}
                aria-label="Supprimer"
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  )
}
