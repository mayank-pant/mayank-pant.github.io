<template>
  <Layout>
    <template #home-features-after>
      <HomePosts />
    </template>
  </Layout>
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import HomePosts from './components/HomePosts.vue'

const { Layout } = DefaultTheme
</script>
