<template>
  <z-card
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
      <span>浏览 {{ post.views }}</span>
      <span>点赞 {{ post.likes }}</span>
      <span>评论 {{ post.comments }}</span>
    </div>
  </z-card>
</template>

<script setup>
const post = {
  cover: 'https://interk.net/images/default-cover.webp',
  avatar: 'https://interk.net/images/default-avatar.webp',
  author: 'ZenlessUI',
  title: '[ 情报 ] Zenless UI 发布',
  excerpt: '今天是 2024 年 10 月 30 日，Zenless UI v1.0 正式发布！',
  aspect: 'short',
  tags: ['公告', '更新'],
  views: 1024,
  likes: 128,
  comments: 16
}
</script>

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
</style>
