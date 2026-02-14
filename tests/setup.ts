import { createPinia, setActivePinia } from 'pinia'
import { vi } from 'vitest'

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn()
  }),
  useRoute: () => ({
    query: {},
    params: {},
    path: '/'
  }),
  createRouter: vi.fn((options) => ({
    ...options,
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn()
  })),
  createWebHistory: vi.fn(() => ({})),
  RouterLink: {
    template: '<a><slot /></a>'
  },
  RouterView: {
    template: '<slot />'
  }
}))

vi.mock('echarts', () => ({
  __esModule: true,
  default: {
    init: vi.fn(() => ({
      setOption: vi.fn(),
      dispose: vi.fn(),
      resize: vi.fn(),
      showLoading: vi.fn(),
      hideLoading: vi.fn(),
      on: vi.fn(),
      off: vi.fn(),
      getOption: vi.fn(() => ({}))
    })),
    connect: vi.fn(),
    disconnect: vi.fn(),
    registerTheme: vi.fn()
  }
}))

vi.mock('dayjs', () => ({
  __esModule: true,
  default: vi.fn(() => ({
    format: vi.fn(() => '2024-01-01'),
    add: vi.fn(),
    subtract: vi.fn(),
    startOf: vi.fn(),
    endOf: vi.fn(),
    valueOf: vi.fn(() => 1704067200000),
    isSame: vi.fn(() => false),
    isAfter: vi.fn(() => false),
    isBefore: vi.fn(() => false)
  }))
}))

beforeEach(() => {
  setActivePinia(createPinia())
})
