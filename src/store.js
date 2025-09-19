import create from 'zustand'

const STORAGE_KEY = 'dashboard_state'

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const save = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export const useDashboardStore = create((set, get) => ({
  categories: load()?.categories || [],
  setInitial: (categories) => {
    set({ categories })
    save({ categories })
  },
  addWidget: (categoryId, widget) => {
    const categories = get().categories.map((c) =>
      c.id === categoryId ? { ...c, widgets: [...c.widgets, widget] } : c
    )
    set({ categories })
    save({ categories })
  },
  removeWidget: (categoryId, widgetId) => {
    const categories = get().categories.map((c) =>
      c.id === categoryId ? { ...c, widgets: c.widgets.filter((w) => w.id !== widgetId) } : c
    )
    set({ categories })
    save({ categories })
  },
}))
