<template>
  <z-card
    v-if="post"
    style="width: 312px;"
    :image="post.cover"
    :avatar="post.avatar"
    :nickname="post.author"
    :title="post.title"
    :content="post.excerpt"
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
  <slot v-else></slot>
</template>

<script setup>
import { useFirstPost, withPost } from '@/first-post'

const post = useFirstPost()
defineExpose({
  toSource: (source) => post.value ? withPost(source, post.value) : source
})
</script>
