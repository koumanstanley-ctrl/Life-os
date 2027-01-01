export function loadData<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(`life-os-${key}`)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

export function saveData<T>(key: string, value: T): void {
  localStorage.setItem(`life-os-${key}`, JSON.stringify(value))
}

export function createId(): string {
  return crypto.randomUUID()
}
