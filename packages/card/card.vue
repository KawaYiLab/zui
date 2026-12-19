<template>
  <div :class="['z-card', {
    'is-bold': zenless.isBold
  }]">
    <div class="z-card__inner">
      <img
        v-if="image && !imageFailed"
        :src="image"
        alt=""
        class="z-card__image"
        :style="imageAspect ? { aspectRatio: imageAspect } : undefined"
        @error="imageFailed = true"
      >
      <div class="z-card__body">
        <div v-if="avatar || nickname" class="z-card__user">
          <div v-if="avatar" class="z-card__avatar">
            <img :src="avatar" alt="">
          </div>
          <div v-if="nickname" class="z-card__nickname"><span class="z-card__nickname-text">{{ nickname }}</span></div>
        </div>
        <div v-if="title" class="z-card__title">{{ title }}</div>
        <div v-if="content" class="z-card__content">{{ content }}</div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useZenless } from 'zui/index'

defineOptions({
  name: 'ZCard'
})

const zenless = useZenless()
const props = defineProps({
  image: String,
  avatar: String,
  nickname: String,
  title: String,
  content: String,
  aspect: [String, Number]
})
const imageFailed = ref(false)
watch(() => props.image, () => {
  imageFailed.value = false
})
const aspects: Record<string, string> = { short: '700 / 440', middle: '1', long: '692 / 904' }
const imageAspect = computed(() => {
  const a = props.aspect
  if (a === undefined || a === null || a === '') return undefined
  const named = aspects[String(a)]
  if (named) return named
  return String(a)
})
</script>

<style scoped>
@import './card.scss';
</style>
