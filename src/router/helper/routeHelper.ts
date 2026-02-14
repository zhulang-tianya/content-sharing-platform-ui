import type { RouteRecordRaw, RouteLocationNormalized } from 'vue-router'

export function getRoutePath(route: RouteLocationNormalized): string {
  return route.path
}

export function getRouteName(route: RouteLocationNormalized): string {
  return route.name as string
}

export function getRouteMeta(route: RouteLocationNormalized) {
  return route.meta
}

export function isIgnoreAuth(route: RouteLocationNormalized): boolean {
  return !!route.meta?.ignoreAuth
}

export function isHideMenu(route: RouteLocationNormalized): boolean {
  return !!route.meta?.hideMenu
}

export function isHideTab(route: RouteLocationNormalized): boolean {
  return !!route.meta?.hideTab
}

export function isAffix(route: RouteLocationNormalized): boolean {
  return !!route.meta?.affix
}

export function getTitle(route: RouteLocationNormalized): string {
  return (route.meta?.title as string) || ''
}

export function getIcon(route: RouteLocationNormalized): string {
  return (route.meta?.icon as string) || ''
}

export function flattenRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
  const result: RouteRecordRaw[] = []

  function flatten(routeList: RouteRecordRaw[]) {
    routeList.forEach(route => {
      result.push(route)
      if (route.children && route.children.length > 0) {
        flatten(route.children)
      }
    })
  }

  flatten(routes)
  return result
}

export function filterRoutes(
  routes: RouteRecordRaw[],
  predicate: (route: RouteRecordRaw) => boolean
): RouteRecordRaw[] {
  return routes.filter(predicate)
}

export function findRoute(
  routes: RouteRecordRaw[],
  predicate: (route: RouteRecordRaw) => boolean
): RouteRecordRaw | undefined {
  return routes.find(predicate)
}

export default {
  getRoutePath,
  getRouteName,
  getRouteMeta,
  isIgnoreAuth,
  isHideMenu,
  isHideTab,
  isAffix,
  getTitle,
  getIcon,
  flattenRoutes,
  filterRoutes,
  findRoute
}
