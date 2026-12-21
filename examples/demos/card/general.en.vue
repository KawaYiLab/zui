<template>
  <z-card
    :image="post.cover"
    :avatar="post.avatar"
    :nickname="post.author"
    :title="post.title"
    :content="post.excerpt"
    aspect="long"
  ></z-card>
</template>

<script setup>
const post = {
  author: 'ZenlessUI',
  title: '[ NEWS ] Zenless Ver.1.0',
  excerpt: 'Today is Oct.30 2024, the v1.0 of Zenless finally OUT NOW!',
  tags: ['Notice', 'Update'],
  views: 1024,
  likes: 128,
  comments: 16
}
</script>
