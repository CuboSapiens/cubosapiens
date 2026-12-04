"use client"

import { useCallback, useSyncExternalStore } from "react"

const STORAGE_KEY = "cubosapiens_user_name"
const NAME_EVENT = "cubosapiens:user-name"

const emptySubscribe = () => () => {}

function subscribeToName(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      onStoreChange()
    }
  }
  window.addEventListener("storage", handleStorage)
  window.addEventListener(NAME_EVENT, onStoreChange)
  return () => {
    window.removeEventListener("storage", handleStorage)
    window.removeEventListener(NAME_EVENT, onStoreChange)
  }
}

export function useUserName() {
  const name = useSyncExternalStore(
    subscribeToName,
    () => window.localStorage.getItem(STORAGE_KEY),
    () => null
  )
  const isLoaded = useSyncExternalStore(emptySubscribe, () => true, () => false)

  const setName = useCallback((newName: string) => {
    const trimmed = newName.trim()
    if (!trimmed) return
    window.localStorage.setItem(STORAGE_KEY, trimmed)
    window.dispatchEvent(new Event(NAME_EVENT))
  }, [])

  const clearName = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event(NAME_EVENT))
  }, [])

  return { name, setName, clearName, isLoaded }
}
