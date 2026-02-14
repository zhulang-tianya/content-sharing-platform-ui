import type { Recordable, Nullable } from '@/types/global'

interface TreeItem {
  id: string | number
  parentId?: string | number | null
  children?: TreeItem[]
  [key: string]: any
}

interface TreeOptions {
  idKey?: string
  parentIdKey?: string
  childrenKey?: string
  rootId?: string | number | null
}

export function arrayToTree<T extends TreeItem>(
  items: T[],
  options: TreeOptions = {}
): T[] {
  const {
    idKey = 'id',
    parentIdKey = 'parentId',
    childrenKey = 'children',
    rootId = null
  } = options

  const result: T[] = []
  const itemMap: Recordable = {}

  for (const item of items) {
    itemMap[item[idKey]] = { ...item, [childrenKey]: [] }
  }

  for (const item of items) {
    const id = item[idKey]
    const parentId = item[parentIdKey]
    const treeItem = itemMap[id]

    if (parentId === rootId || parentId === undefined || parentId === null) {
      result.push(treeItem)
    } else {
      if (itemMap[parentId]) {
        itemMap[parentId][childrenKey].push(treeItem)
      }
    }
  }

  return result
}

export function treeToArray<T extends TreeItem>(
  tree: T[],
  options: TreeOptions = {}
): T[] {
  const { childrenKey = 'children' } = options
  const result: T[] = []

  function flatten(items: T[]) {
    items.forEach((item) => {
      const { [childrenKey]: children, ...rest } = item
      result.push(rest as T)
      if (children && children.length > 0) {
        flatten(children as T[])
      }
    })
  }

  flatten(tree)
  return result
}

export function findTreeNode<T extends TreeItem>(
  tree: T[],
  predicate: (node: T) => boolean,
  options: TreeOptions = {}
): Nullable<T> {
  const { childrenKey = 'children' } = options

  for (const node of tree) {
    if (predicate(node)) {
      return node
    }

    if (node[childrenKey] && node[childrenKey].length > 0) {
      const found = findTreeNode(node[childrenKey] as T[], predicate, options)
      if (found) {
        return found
      }
    }
  }

  return null
}

export function filterTree<T extends TreeItem>(
  tree: T[],
  predicate: (node: T) => boolean,
  options: TreeOptions = {}
): T[] {
  const { childrenKey = 'children' } = options

  return tree
    .filter((node) => predicate(node))
    .map((node) => {
      if (node[childrenKey] && node[childrenKey].length > 0) {
        return {
          ...node,
          [childrenKey]: filterTree(node[childrenKey] as T[], predicate, options)
        }
      }
      return node
    })
}

export function mapTree<T extends TreeItem, R extends Record<string, any>>(
  tree: T[],
  mapper: (node: T) => R,
  options: TreeOptions = {}
): R[] {
  const { childrenKey = 'children' } = options

  return tree.map((node) => {
    const mappedNode = mapper(node)
    const result = { ...mappedNode } as Record<string, any>
    if (node[childrenKey] && node[childrenKey].length > 0) {
      result[childrenKey] = mapTree(node[childrenKey] as T[], mapper, options)
    }
    return result as R
  })
}

export function eachTree<T extends TreeItem>(
  tree: T[],
  callback: (node: T, level: number, parent: Nullable<T>) => void,
  options: TreeOptions = {}
): void {
  const { childrenKey = 'children' } = options

  function traverse(nodes: T[], level: number = 0, parent: Nullable<T> = null) {
    nodes.forEach((node) => {
      callback(node, level, parent)
      if (node[childrenKey] && node[childrenKey].length > 0) {
        traverse(node[childrenKey] as T[], level + 1, node)
      }
    })
  }

  traverse(tree)
}

export function getTreeDepth<T extends TreeItem>(
  tree: T[],
  options: TreeOptions = {}
): number {
  const { childrenKey = 'children' } = options
  let maxDepth = 0

  function traverse(nodes: T[], depth: number) {
    nodes.forEach((node) => {
      if (depth > maxDepth) {
        maxDepth = depth
      }
      if (node[childrenKey] && node[childrenKey].length > 0) {
        traverse(node[childrenKey] as T[], depth + 1)
      }
    })
  }

  traverse(tree, 1)
  return maxDepth
}

export function getTreeLeafNodes<T extends TreeItem>(
  tree: T[],
  options: TreeOptions = {}
): T[] {
  const { childrenKey = 'children' } = options
  const result: T[] = []

  function traverse(nodes: T[]) {
    nodes.forEach((node) => {
      if (!node[childrenKey] || node[childrenKey].length === 0) {
        result.push(node)
      } else {
        traverse(node[childrenKey] as T[])
      }
    })
  }

  traverse(tree)
  return result
}

export default {
  arrayToTree,
  treeToArray,
  findTreeNode,
  filterTree,
  mapTree,
  eachTree,
  getTreeDepth,
  getTreeLeafNodes
}
