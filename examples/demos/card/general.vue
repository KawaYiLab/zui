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
  title: '[ 情报 ] Zenless UI 发布',
  excerpt: '今天是 2024 年 10 月 30 日，Zenless UI v1.0 正式发布！',
  aspect: 'short'
}
</script>
