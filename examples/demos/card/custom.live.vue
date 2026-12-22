<template>
  <z-card
    v-if="post"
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
import { useFirstPost } from '@/first-post'

const post = useFirstPost()
</script>
