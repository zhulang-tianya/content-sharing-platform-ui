export type Recordable<T = any> = Record<string, T>

export type Nullable<T> = T | null

export type TimeoutHandle = ReturnType<typeof setTimeout>

export type IntervalHandle = ReturnType<typeof setInterval>

export interface Fn<T = any, R = T> {
  (...arg: T[]): R
}

export interface PromiseFn<T = any> {
  (...arg: any[]): Promise<T>
}

export type EmitType = ReturnType<typeof defineEmits>

export type TargetContext = '_self' | '_blank'

export interface ComponentElRef<T extends HTMLElement = HTMLDivElement> {
  $el: T
}

export type ComponentRef<T extends HTMLElement = HTMLDivElement> = ComponentElRef<T> | null

export type ElRef<T extends HTMLElement = HTMLDivElement> = Nullable<T>

export type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>
}

export type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never }

export type XOR<T, U> = T | U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : T | U

export type Writeable<T> = { -readonly [P in keyof T]: T[P] }

export type WritableArray<T> = T[]

export interface FnWithStop {
  (): void
  stop: () => void
}

export type MaybePromise<T> = T | Promise<T>

export type MaybeArray<T> = T | T[]

export type MaybeRef<T> = T | import('vue').Ref<T>

export type MaybeComputedRef<T> = T | import('vue').ComputedRef<T>
