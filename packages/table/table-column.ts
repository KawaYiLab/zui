import { defineComponent, h, type PropType, type SlotsType, type VNode } from 'vue'

export interface TableColumnScope {
  row: Record<string, unknown>
  column: Record<string, unknown>
  index: number
}

export default defineComponent({
  name: 'ZTableColumn',
  props: {
    prop: String,
    label: String,
    width: [String, Number],
    align: String as PropType<'left' | 'center' | 'right'>
  },
  slots: Object as SlotsType<{
    default?: (scope: TableColumnScope) => VNode[]
    header?: (scope: Pick<TableColumnScope, 'column'>) => VNode[]
  }>,
  render() {
    return h('div', this.$slots.default ? this.$slots.default({
      row: {},
      column: {},
      index: -1
    }) : [])
  }
})
