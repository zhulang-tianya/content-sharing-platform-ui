import { computed, unref } from 'vue'
import { useUserStore } from '@/stores/modules/user'
import type { MaybeRef } from '@/types/global'

export function usePermission() {
  const userStore = useUserStore()

  function hasPermission(value: MaybeRef<string | string[]>): boolean {
    const permissions = userStore.getPermissions
    const valueRef = unref(value)

    if (!permissions || permissions.length === 0) {
      return false
    }

    if (Array.isArray(valueRef)) {
      return valueRef.some((item: string) => permissions.includes(item))
    }

    return permissions.includes(valueRef)
  }

  function hasEveryPermission(value: MaybeRef<string[]>): boolean {
    const permissions = userStore.getPermissions
    const valueRef = unref(value)

    if (!permissions || permissions.length === 0) {
      return false
    }

    return valueRef.every((item: string) => permissions.includes(item))
  }

  function hasSomePermission(value: MaybeRef<string[]>): boolean {
    const permissions = userStore.getPermissions
    const valueRef = unref(value)

    if (!permissions || permissions.length === 0) {
      return false
    }

    return valueRef.some((item: string) => permissions.includes(item))
  }

  function hasRole(value: MaybeRef<string | string[]>): boolean {
    const roles = userStore.getRoles
    const valueRef = unref(value)

    if (!roles || roles.length === 0) {
      return false
    }

    if (Array.isArray(valueRef)) {
      return valueRef.some((item: string) => roles.includes(item))
    }

    return roles.includes(valueRef)
  }

  const isAdmin = computed(() => hasRole('admin'))
  const isLoggedIn = computed(() => userStore.isLoggedIn)

  return {
    hasPermission,
    hasEveryPermission,
    hasSomePermission,
    hasRole,
    isAdmin,
    isLoggedIn
  }
}

export default usePermission
