<template>
  <div :class="['z-table', {
    'z-table--border': border,
    'z-table--sticky': stickyTop !== undefined,
    'z-table--scroll': maxHeightValue !== undefined,
    'is-bold': zenless.isBold
  }]" :style="{ maxHeight: maxHeightValue, '--z-table-sticky-top': stickyTop }">
    <viewport>
      <table class="z-table__body" cellspacing="0" cellpadding="0" border="0">
        <colgroup>
          <col v-for="(item, col) of columns" :key="col" :width="item.props?.width"></col>
        </colgroup>
        <thead>
          <tr class="z-table__row z-table__header">
            <th :class="['z-table__cell', alignClass(item)]" v-for="(item, col) of columns" :key="col">
              <cell
                :column="item.props"
                :render="colSlot(item, 'header')"
              >{{ item.props?.label }}</cell>
            </th>
          </tr>
          <tr class="z-table__separator" aria-hidden="true">
            <td :colspan="columns.length || 1"><div class="z-table__line"></div></td>
          </tr>
        </thead>
        <tbody>
          <tr class="z-table__row" v-for="(row, index) of data" :key="index">
            <td :class="['z-table__cell', alignClass(item)]" v-for="(item, col) of columns" :key="col">
              <cell
                :row="row"
                :column="item.props"
                :index="index"
                :render="colSlot(item, 'default')"
              >{{ row[colProp(item)] }}</cell>
            </td>
          </tr>
          <tr v-if="!data || data.length === 0" class="z-table__row">
            <td class="z-table__cell" :colspan="columns.length || 1">
              <slot name="empty"></slot>
              <div v-if="!slots.empty" class="empty">{{ emptyText || defaultEmptyText }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </viewport>
  </div>
</template>

<script setup lang="ts">
import { shallowRef, useSlots, computed, watchEffect, onBeforeUpdate, h, Fragment, Comment, type FunctionalComponent, type PropType, type VNode } from 'vue'
import ZScrollbar from '../scrollbar/scrollbar.vue'
import { isValidValue, toCssLength } from '@src/utils'
import { useZenless } from 'zui/index'
import { zhCn } from 'zui/locale/index'
import Cell from './cell'

defineOptions({
  name: 'ZTable'
})

const zenless = useZenless()
const props = defineProps({
  data: Array as PropType<Record<string, unknown>[]>,
  border: {
    type: Boolean,
    default: true
  },
  emptyText: String,
  sticky: {
    type: [Boolean, Number, String],
    default: false
  },
  maxHeight: [Number, String]
})

const slots = useSlots()
const defaultEmptyText = computed(() => zenless?.locale?.data?.table?.empty || zhCn.data.table.empty)

const maxHeightValue = computed(() => (
  isValidValue(props.maxHeight) && props.maxHeight !== '' ? toCssLength(props.maxHeight) : undefined
))
const stickyTop = computed(() => {
  const { sticky } = props
  if (maxHeightValue.value !== undefined || !isValidValue(sticky) || sticky === false) return undefined
  return sticky === true ? '0px' : toCssLength(sticky)
})
const Viewport: FunctionalComponent = (_, { slots }) => (
  maxHeightValue.value === undefined ? slots.default?.() : h(ZScrollbar, { fixed: false }, { default: slots.default })
)

const collectColumns = (nodes: unknown[] | undefined, out: VNode[] = []): VNode[] => {
  for (const node of nodes || []) {
    const v = node as VNode | null
    if (!v || v.type === Comment) continue
    if (v.type === Fragment && Array.isArray(v.children)) collectColumns(v.children, out)
    else if ((v.type as { name?: string } | undefined)?.name === 'ZTableColumn') out.push(v)
  }
  return out
}
const readColumns = () => collectColumns(slots.default?.())
const columns = shallowRef<VNode[]>([])
watchEffect(() => {
  columns.value = readColumns()
})
onBeforeUpdate(() => {
  columns.value = readColumns()
})
const colProp = (item: VNode): string => String(item.props?.prop ?? '')
const colSlot = (item: VNode, name: 'header' | 'default') => {
  const children = item.children
  if (!children || typeof children !== 'object' || Array.isArray(children)) return undefined
  return (children as Record<string, unknown>)[name] as ((props: object) => VNode[]) | undefined
}
const alignClass = (item: VNode) => {
  const align = item.props?.align
  return align === 'left' || align === 'right' ? `is-${align}` : undefined
}
</script>

<style>
@import './table.scss';
</style>
