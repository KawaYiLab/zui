<template>
  <z-card
    style="width: 312px;"
    :image="post.cover"
    :avatar="post.avatar"
    :nickname="post.author"
    :title="post.title"
    :content="post.excerpt"
    :aspect="post.aspect"
  ></z-card>
</template>

<script setup>
const post = {
  cover: 'https://interk.net/images/default-cover.webp',
  avatar: 'https://interk.net/images/default-avatar.webp',
  author: 'ZenlessUI',
  title: '[ NEWS ] Zenless Ver.1.0',
  excerpt: 'Today is Oct.30 2024, the v1.0 of Zenless finally OUT NOW!',
  aspect: 'short'
}
</script>
