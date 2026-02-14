import type { Directive, DirectiveBinding } from 'vue'
import { ElLoading } from 'element-plus'

function createLoading(el: HTMLElement, _binding: DirectiveBinding<boolean>) {
  const loadingInstance = ElLoading.service({
    target: el,
    lock: true,
    text: '加载中...',
    background: 'rgba(255, 255, 255, 0.7)'
  })
  
  el.setAttribute('loading-instance', 'true')
  ;(el as any)._loadingInstance = loadingInstance
}

function removeLoading(el: HTMLElement) {
  if (el.getAttribute('loading-instance')) {
    const loadingInstance = (el as any)._loadingInstance
    if (loadingInstance) {
      loadingInstance.close()
    }
    el.removeAttribute('loading-instance')
  }
}

export const loading: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding<boolean>) {
    if (binding.value) {
      createLoading(el, binding)
    }
  },
  updated(el: HTMLElement, binding: DirectiveBinding<boolean>) {
    if (binding.value) {
      if (!el.getAttribute('loading-instance')) {
        createLoading(el, binding)
      }
    } else {
      removeLoading(el)
    }
  },
  unmounted(el: HTMLElement) {
    removeLoading(el)
  }
}

export default loading
