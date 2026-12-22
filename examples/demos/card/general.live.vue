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
  ></z-card>
  <slot v-else></slot>
</template>

<script setup>
import { useFirstPost, withPost } from '@/first-post'

const post = useFirstPost()
defineExpose({
  toSource: (source) => post.value ? withPost(source, post.value) : source
})
</script>
