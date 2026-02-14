import type { RouteRecordRaw, RouteMeta } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta extends RouteMeta {
    title?: string
    icon?: string
    hideMenu?: boolean
    hideBreadcrumb?: boolean
    hideChildrenInMenu?: boolean
    currentActiveMenu?: string
    ignoreRoute?: boolean
    hideTab?: boolean
    frameSrc?: string
    carryParam?: boolean
    ignoreAuth?: boolean
    ignoreKeepAlive?: boolean
    affix?: boolean
    orderNo?: number
    dynamicLevel?: number
    realPath?: string
  }
}

export interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'children' | 'meta'> {
  name?: string
  meta?: RouteMeta
  component?: any
  children?: AppRouteRecordRaw[]
  props?: boolean | Recordable | ((to: RouteLocationNormalized) => Recordable)
  fullPath?: string
}

export interface MenuTag {
  path: string
  name?: string
  title?: string
  affix?: boolean
  icon?: string
}

export interface RouteLocationNormalized extends RouteLocationNormalizedGeneric {
  matched: RouteLocationMatched[]
}

export interface RouteLocationMatched {
  path: string
  name?: string | symbol
  meta?: RouteMeta
  redirectedFrom?: RouteLocation
  components?: Record<string, any>
  instances?: Record<string, any>
  enterCallbacks?: Record<string, NavigationGuardNextCallback[]>
  leaveGuards?: Set<NavigationGuard>
  updateGuards?: Set<NavigationGuard>
  beforeEnterGuards?: NavigationGuard[]
}

export type RouteLocation = RouteLocationNormalized

export interface NavigationGuard {
  (
    to: RouteLocationNormalized,
    from: RouteLocationNormalized,
    next: NavigationGuardNext
  ): NavigationGuardResult | Promise<NavigationGuardResult>
}

export type NavigationGuardResult =
  | void
  | boolean
  | RouteLocationRaw
  | NavigationGuardNextCallback

export type NavigationGuardNextCallback = (vm: any) => any

export interface NavigationGuardNext {
  (result?: NavigationGuardResult): void
  (error: Error): void
}
