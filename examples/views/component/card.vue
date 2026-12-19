<template>
  <div class="component">
    <div class="component-title">{{ $t('component.card.title') }}</div>
    <div class="component-header">{{ $t('component.card.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-card
          :image="post.image"
          :avatar="post.avatar"
          :nickname="post.nickname"
          :title="post.title"
          :content="post.content"
          :aspect="post.aspect"
        ></z-card>
      </div>
      <source-code collapse :code="codes.general"></source-code>
    </div>
    <div class="component-header">{{ $t('component.card.custom') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-card
          :image="post.image"
          :avatar="post.avatar"
          :nickname="post.nickname"
          :title="post.title"
          :content="post.content"
          :aspect="post.aspect"
        >
          <div v-if="post.tags.length" class="card-tags">
            <span v-for="tag in post.tags" :key="tag" class="card-tag"># {{ tag }}</span>
          </div>
          <div class="card-stats">
            <span>{{ $t('component.card.views') }} {{ post.views }}</span>
            <span>{{ $t('component.card.likes') }} {{ post.likes }}</span>
            <span>{{ $t('component.card.comments') }} {{ post.comments }}</span>
          </div>
        </z-card>
      </div>
      <source-code collapse :code="codes.custom"></source-code>
    </div>
    <div class="component-header">Card Attributes</div>
    <attribute-table :data="cardAttributes"></attribute-table>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { $t } from '@/locale'

const POSTS_API = 'https://ik.tiwat.cn/v1/posts?limit=20'
const toAspect = (w, h) => {
  const r = w > 0 && h > 0 ? w / h : 0
  if (!r || r >= Math.sqrt(700 / 440)) return 'short'
  if (r <= Math.sqrt(692 / 904)) return 'long'
  return 'middle'
}
const toExcerpt = (raw) => (raw || '')
  .replace(/!\[[^\]]*\]\([^)]*\)?/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)?/g, '$1')
  .replace(/\s+/g, ' ')
  .trim()

const remote = ref(null)
onMounted(async () => {
  try {
    const res = await fetch(POSTS_API)
    if (!res.ok) return
    const data = await res.json()
    const first = data.pinned?.[0] ?? data.items?.[0]
    if (!first) return
    const cover = first.cover
    remote.value = {
      image: cover?.thumbUrl ? cover.thumbUrl.replace('w_360', 'w_720') : cover?.url,
      avatar: first.author?.anonymous ? undefined : first.author?.avatarUrl,
      nickname: first.author?.name,
      title: first.title,
      content: toExcerpt(first.excerpt),
      aspect: cover ? toAspect(cover.width, cover.height) : undefined,
      tags: (first.tags || []).map((t) => t.name).slice(0, 3),
      views: first.viewCount ?? 0,
      likes: first.likeCount ?? 0,
      comments: first.commentCount ?? 0
    }
  } catch (e) {
  }
})
const post = computed(() => remote.value ?? {
  image: undefined,
  avatar: undefined,
  nickname: 'ZenlessUI',
  title: $t('component.card.demo-title'),
  content: $t('component.card.demo-content'),
  aspect: undefined,
  tags: [],
  views: 0,
  likes: 0,
  comments: 0
})

const codes = computed(() => ({
  general: `<z-card
  :image="post.cover"
  :avatar="post.avatar"
  :nickname="post.author"
  :title="post.title"
  :content="post.excerpt"
  aspect="long"
></z-card>`,
  custom: `<z-card
  :image="post.cover"
  :avatar="post.avatar"
  :nickname="post.author"
  :title="post.title"
  :content="post.excerpt"
  aspect="long"
>
  <div class="card-tags">
    <span v-for="tag in post.tags" :key="tag" class="card-tag"># {{ tag }}</span>
  </div>
  <div class="card-stats">
    <span>${$t('component.card.views')} {{ post.views }}</span>
    <span>${$t('component.card.likes')} {{ post.likes }}</span>
    <span>${$t('component.card.comments')} {{ post.comments }}</span>
  </div>
</z-card>

<style>
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.card-tag {
  padding: 2px 10px;
  border-radius: 999px;
  background: #363636;
  font-size: 13px;
  color: #c4c4c4;
}
.card-stats {
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: #8a8a8a;
}
</style>`
}))
const cardAttributes = computed(() => [{
  prop: 'image',
  desc: $t('attribute.card.image'),
  type: 'string'
}, {
  prop: 'avatar',
  desc: $t('attribute.card.avatar'),
  type: 'string'
}, {
  prop: 'nickname',
  desc: $t('attribute.card.nickname'),
  type: 'string'
}, {
  prop: 'title',
  desc: $t('attribute.card.title'),
  type: 'string'
}, {
  prop: 'content',
  desc: $t('attribute.card.content'),
  type: 'string'
}, {
  prop: 'aspect',
  desc: $t('attribute.card.aspect'),
  type: 'string / number',
  values: 'short / middle / long'
}])
</script>

<style scoped lang="scss">
.z-card {
  width: 312px;
}
.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.card-tag {
  padding: 2px 10px;
  border-radius: 999px;
  background: #363636;
  font-size: 13px;
  color: #c4c4c4;
}
.card-stats {
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: #8a8a8a;
}
</style>
