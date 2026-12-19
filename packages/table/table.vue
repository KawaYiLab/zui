<template>
  <div :class="['z-table', {
    'z-table--border': border,
    'is-bold': zenless.isBold
  }]">
    <table class="z-table__body" cellspacing="0" cellpadding="0" border="0">
      <colgroup>
        <col v-for="(item, col) of columns" :key="col" :width="item.props?.width"></col>
      </colgroup>
      <thead>
        <tr class="z-table__row z-table__header">
          <th :class="['z-table__cell', alignClass(item)]" v-for="(item, col) of columns" :key="col">
            <cell
              :column="item.props"
              :render="item.children?.header"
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
              :render="item.children?.default"
            >{{ row[item.props?.prop] }}</cell>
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
  </div>
</template>

<script setup>
import { shallowRef, useSlots, computed, watchEffect, onBeforeUpdate, Fragment, Comment } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { zhCn } from 'zenless-ui/locale/index'
import Cell from './cell'

defineOptions({
  name: 'ZTable'
})

const zenless = useZenless()
defineProps({
  data: Array,
  border: {
    type: Boolean,
    default: true
  },
  emptyText: String
})

const slots = useSlots()
const defaultEmptyText = computed(() => zenless?.locale?.data?.table?.empty || zhCn.data.table.empty)

const collectColumns = (nodes, out = []) => {
  for (const v of nodes || []) {
    if (!v || v.type === Comment) continue
    if (v.type === Fragment && Array.isArray(v.children)) collectColumns(v.children, out)
    else if (v.type?.name === 'ZTableColumn') out.push(v)
  }
  return out
}
const readColumns = () => collectColumns(slots.default?.())
const columns = shallowRef([])
watchEffect(() => {
  columns.value = readColumns()
})
onBeforeUpdate(() => {
  columns.value = readColumns()
})
const alignClass = (item) => {
  const align = item.props?.align
  return align === 'left' || align === 'right' ? `is-${align}` : undefined
}
</script>

<style scoped>
@import './table.scss';
</style>
