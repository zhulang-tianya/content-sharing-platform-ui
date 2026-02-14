import { describe, it, expect } from 'vitest'
import {
  arrayToTree,
  treeToArray,
  findTreeNode,
  filterTree,
  eachTree,
  getTreeDepth,
  getTreeLeafNodes
} from '@/utils/tree'

describe('tree 树形工具函数测试', () => {
  const flatArray = [
    { id: 1, parentId: null, name: 'Root 1' },
    { id: 2, parentId: 1, name: 'Child 1-1' },
    { id: 3, parentId: 1, name: 'Child 1-2' },
    { id: 4, parentId: 2, name: 'Child 1-1-1' },
    { id: 5, parentId: null, name: 'Root 2' },
    { id: 6, parentId: 5, name: 'Child 2-1' }
  ]

  describe('arrayToTree', () => {
    it('应该将扁平数组转换为树形结构', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })

      expect(tree.length).toBe(2)
      expect(tree[0].name).toBe('Root 1')
      expect(tree[0].children.length).toBe(2)
      expect(tree[0].children[0].children.length).toBe(1)
    })
  })

  describe('treeToArray', () => {
    it('应该将树形结构转换为扁平数组', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const result = treeToArray(tree)

      expect(result.length).toBe(6)
      expect(result.find((item) => item.id === 4)).toBeDefined()
    })
  })

  describe('findTreeNode', () => {
    it('应该找到匹配的节点', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const node = findTreeNode(tree, (node) => node.id === 4)

      expect(node).toBeDefined()
      expect(node?.name).toBe('Child 1-1-1')
    })

    it('找不到节点时应该返回 null', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const node = findTreeNode(tree, (node) => node.id === 999)

      expect(node).toBeNull()
    })
  })

  describe('filterTree', () => {
    it('应该过滤树形结构', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const result = filterTree(tree, (node) => node.id !== 2)

      expect(result[0].children.length).toBe(1)
      expect(result[0].children[0].name).toBe('Child 1-2')
    })
  })

  describe('eachTree', () => {
    it('应该遍历所有节点', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const names: string[] = []

      eachTree(tree, (node) => {
        names.push(node.name)
      })

      expect(names.length).toBe(6)
      expect(names).toContain('Root 1')
      expect(names).toContain('Child 1-1-1')
    })
  })

  describe('getTreeDepth', () => {
    it('应该计算树的深度', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const depth = getTreeDepth(tree)

      expect(depth).toBe(3)
    })
  })

  describe('getTreeLeafNodes', () => {
    it('应该获取所有叶子节点', () => {
      const tree = arrayToTree(flatArray, { parentIdKey: 'parentId' })
      const leaves = getTreeLeafNodes(tree)

      expect(leaves.length).toBe(3)
      expect(leaves.map((n) => n.name)).toContain('Child 1-1-1')
      expect(leaves.map((n) => n.name)).toContain('Child 1-2')
      expect(leaves.map((n) => n.name)).toContain('Child 2-1')
    })
  })
})
