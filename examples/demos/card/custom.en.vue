<template>
  <z-card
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
      <span>Views {{ post.views }}</span>
      <span>Likes {{ post.likes }}</span>
      <span>Comments {{ post.comments }}</span>
    </div>
  </z-card>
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
