import type { PiniaPluginContext } from 'pinia'

interface PersistOptions {
  key?: string
  paths?: string[]
}

declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: PersistOptions | boolean
  }
}

export function piniaPersist(context: PiniaPluginContext) {
  const { store, options } = context
  const { persist } = options

  if (!persist) {
    return
  }

  const persistOptions = typeof persist === 'boolean' ? {} : persist
  const key = persistOptions.key || store.$id

  const storedState = localStorage.getItem(key)
  if (storedState) {
    try {
      const parsedState = JSON.parse(storedState)
      if (persistOptions.paths) {
        persistOptions.paths.forEach(path => {
          if (parsedState[path] !== undefined) {
            store.$patch({ [path]: parsedState[path] })
          }
        })
      } else {
        store.$patch(parsedState)
      }
    } catch (e) {
      console.error('Failed to parse persisted state:', e)
    }
  }

  store.$subscribe((_mutation, state) => {
    try {
      let stateToPersist = state
      
      if (persistOptions.paths) {
        stateToPersist = {} as any
        persistOptions.paths.forEach(path => {
          stateToPersist[path] = state[path]
        })
      }
      
      localStorage.setItem(key, JSON.stringify(stateToPersist))
    } catch (e) {
      console.error('Failed to persist state:', e)
    }
  })
}

export default piniaPersist
