<template>
  <div class="vp-doc home-posts">
    <div class="container">
      <div
        v-for="post in posts"
        :key="post.url"
        class="post-item"
      >
        <a :href="post.url" class="post-link">
          <div class="post-title">{{ post.title }}</div>
          <div class="post-excerpt">{{ post.excerpt }}</div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { data as posts } from '../../../posts/posts.data'
</script>

<style scoped>
.home-posts {
  padding: 0 !important;
}

.container {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 2rem;
}

.post-item {
  border-bottom: 1px solid var(--vp-c-border);
  padding: 1.5rem 0;
}

.post-link {
  text-decoration: none;
  display: block;
}

.post-link:hover .post-title {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.post-title {
  font-family: "et-bembo", Georgia, serif;
  font-weight: 600;
  font-size: 1.75rem;
  line-height: 1.3;
  color: var(--vp-c-brand-1);
}

.post-excerpt {
  font-family: "et-bembo", Georgia, serif;
  font-size: 1.375rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  margin-top: 0.5rem;
}
</style>
