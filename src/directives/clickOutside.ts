import type { Directive, DirectiveBinding } from 'vue'
import type { Fn } from '@/types/global'

type DocumentHandler = <T extends MouseEvent>(mouseup: T, mousedown: T) => void

const nodeList: Map<HTMLElement, DocumentHandler> = new Map()

let startClick: MouseEvent

document.addEventListener('mousedown', (e: MouseEvent) => {
  startClick = e
})

document.addEventListener('mouseup', (e: MouseEvent) => {
  nodeList.forEach((handler) => {
    handler(e, startClick)
  })
})

function createDocumentHandler(el: HTMLElement, binding: DirectiveBinding<Fn>): DocumentHandler {
  return function (mouseup, mousedown) {
    const mouseUpTarget = mouseup.target as Node
    const mouseDownTarget = mousedown.target as Node

    const isBound = !binding.instance
    const isTargetExists = !mouseUpTarget || !mouseDownTarget
    const isContainedByEl = el.contains(mouseUpTarget) || el.contains(mouseDownTarget)
    const isSelf = el === mouseUpTarget

    if (isBound || isTargetExists || isContainedByEl || isSelf) {
      return
    }

    binding.value()
  }
}

export const clickOutside: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding<Fn>) {
    nodeList.set(el, createDocumentHandler(el, binding))
  },
  updated(el: HTMLElement, binding: DirectiveBinding<Fn>) {
    nodeList.set(el, createDocumentHandler(el, binding))
  },
  unmounted(el: HTMLElement) {
    nodeList.delete(el)
  }
}

export default clickOutside
