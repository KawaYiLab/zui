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
  title: '[ 情报 ] Zenless UI 发布',
  excerpt: '今天是 2024 年 10 月 30 日，Zenless UI v1.0 正式发布！',
  tags: ['公告', '更新'],
  views: 1024,
  likes: 128,
  comments: 16
}
</script>
