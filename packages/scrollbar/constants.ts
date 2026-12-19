import type { ComputedRef, InjectionKey, Ref } from 'vue'

export interface ScrollbarContext {
  wrapRef: Ref<HTMLElement | null>
  fixedAxis: ComputedRef<{ x: boolean; y: boolean }>
}
export const scrollbarContextKey: InjectionKey<ScrollbarContext> = Symbol('scrollbarContextKey')

export interface BarAxis {
  offset: 'offsetHeight' | 'offsetWidth'
  scroll: 'scrollTop' | 'scrollLeft'
  scrollSize: 'scrollHeight' | 'scrollWidth'
  size: 'height' | 'width'
  key: 'vertical' | 'horizontal'
  axis: 'Y' | 'X'
  client: 'clientY' | 'clientX'
  direction: 'top' | 'left'
}

export const barContext: Record<'vertical' | 'horizontal', BarAxis> = {
  vertical: {
    offset: 'offsetHeight',
    scroll: 'scrollTop',
    scrollSize: 'scrollHeight',
    size: 'height',
    key: 'vertical',
    axis: 'Y',
    client: 'clientY',
    direction: 'top'
  },
  horizontal: {
    offset: 'offsetWidth',
    scroll: 'scrollLeft',
    scrollSize: 'scrollWidth',
    size: 'width',
    key: 'horizontal',
    axis: 'X',
    client: 'clientX',
    direction: 'left'
  }
}