<template>
  <z-card
    v-if="post"
    :image="post.cover"
    :avatar="post.avatar"
    :nickname="post.author"
    :title="post.title"
    :content="post.excerpt"
    :aspect="post.aspect"
  ></z-card>
  <slot v-else></slot>
</template>

<script setup>
import { useFirstPost } from '@/first-post'

const post = useFirstPost()
</script>
