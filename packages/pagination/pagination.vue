<template>
  <div :class="['z-pagination', {
    'is-minimal': minimal,
    'is-bold': zenless.isBold
  }]" role="navigation" :aria-label="navLabel">
    <z-button class="z-pagination__prev" :disabled="isFirstPage" :aria-label="prevLabel" @click="onPrevPage">
      <span v-if="minimal" class="z-pagination__arrow z-icon-arrow-left" aria-hidden="true"></span>
      <template v-else><span class="z-pagination__flow" aria-hidden="true"></span><span>{{ prevLabel }}</span></template>
    </z-button>
    <div :class="['z-pagination__content', { 'is-italic': zenless.isItalic }]" aria-live="polite" aria-atomic="true">
      <Transition :name="`z-pagination-${direction}`" mode="out-in">
        <span :key="currentPage" class="z-pagination__current">{{ currentPage }}</span>
      </Transition>
      <span v-if="!minimal" class="z-pagination__total">/{{ pageCount }}</span>
    </div>
    <z-button class="z-pagination__next" :disabled="isLastPage" :aria-label="nextLabel" @click="onNextPage">
      <span v-if="minimal" class="z-pagination__arrow z-icon-arrow-right" aria-hidden="true"></span>
      <template v-else><span class="z-pagination__flow" aria-hidden="true"></span><span>{{ nextLabel }}</span></template>
    </z-button>
  </div>
</template>

<script setup lang="ts">
import ZButton from '../button/button.vue'
import { computed, ref, watch } from 'vue'
import { prefixNumber } from '@src/utils/index'
import { useZenless } from 'zui/index'
import { zhCn } from 'zui/locale/index'

defineOptions({
  name: 'ZPagination'
})

const zenless = useZenless()
const props = defineProps({
  pageSize: {
    type: Number,
    default: 10
  },
  total: {
    type: Number,
    default: 0
  },
  prevText: String,
  nextText: String,
  minimal: Boolean
})
const modelValue = defineModel<number>({ default: 1 })
const pageTotal = computed(() => {
  const size = props.pageSize > 0 ? props.pageSize : 10
  const total = Number.isFinite(props.total) && props.total > 0 ? props.total : 0
  return Math.max(1, Math.ceil(total / size))
})
const clampPage = (n: number) => Math.min(pageTotal.value, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1))
const page = computed(() => clampPage(modelValue.value))
const currentPage = computed(() => prefixNumber(page.value))
const pageCount = computed(() => prefixNumber(pageTotal.value))
const isFirstPage = computed(() => page.value <= 1)
const isLastPage = computed(() => page.value >= pageTotal.value)
const localeText = (key: 'prev' | 'next' | 'label') => zenless?.locale?.data?.pagination?.[key] || zhCn.data.pagination[key]
const prevLabel = computed(() => props.prevText || localeText('prev'))
const nextLabel = computed(() => props.nextText || localeText('next'))
const navLabel = computed(() => localeText('label') || '分页')
const emits = defineEmits<{
  change: [page: number]
}>()

watch([modelValue, pageTotal], () => {
  if (!(props.total > 0)) return
  const value = modelValue.value
  if (value > pageTotal.value || value < 1 || !Number.isFinite(value)) modelValue.value = clampPage(value)
}, { immediate: true })

const direction = ref<'next' | 'prev'>('next')
watch(modelValue, (value, old) => {
  direction.value = value >= old ? 'next' : 'prev'
})

const onPrevPage = () => {
  if (isFirstPage.value) return
  const next = page.value - 1
  modelValue.value = next
  emits('change', next)
}
const onNextPage = () => {
  if (isLastPage.value) return
  const next = page.value + 1
  modelValue.value = next
  emits('change', next)
}
</script>

<style>
@import './pagination.scss';
</style>
