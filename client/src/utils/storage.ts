let storageWrapper: StorageWrapper | null = null

export interface StorageWrapper {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
  clear(): void
}

export function initStorage(wrapper: StorageWrapper) {
  storageWrapper = wrapper
}

export function getItem(key: string): string | null {
  if (!storageWrapper) {
    return localStorage.getItem(key)
  }
  return storageWrapper.getItem(key)
}

export function setItem(key: string, value: string): void {
  if (!storageWrapper) {
    localStorage.setItem(key, value)
    return
  }
  storageWrapper.setItem(key, value)
}

export function removeItem(key: string): void {
  if (!storageWrapper) {
    localStorage.removeItem(key)
    return
  }
  storageWrapper.removeItem(key)
}

export function clear(): void {
  if (!storageWrapper) {
    localStorage.clear()
    return
  }
  storageWrapper.clear()
}