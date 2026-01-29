<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Post {
  title: string
  date: string
  description: string
  tags: string[]
  url: string
}

const posts = ref<Post[]>([])

onMounted(async () => {
  posts.value = [
    {
      title: 'Getting Started with VitePress',
      date: '2024-01-15',
      description: 'Learn how to set up and customize your VitePress blog with modern styling and dark mode support.',
      tags: ['VitePress', 'Tutorial', 'Getting Started'],
      url: '/posts/getting-started-vitepress.html'
    },
    {
      title: 'Tailwind CSS Integration Guide',
      date: '2024-01-20',
      description: 'Complete guide to integrating Tailwind CSS 4 with VitePress for modern, responsive styling.',
      tags: ['Tailwind CSS', 'Styling', 'Tutorial'],
      url: '/posts/tailwind-css-integration.html'
    },
    {
      title: 'Modern Web Design Principles',
      date: '2024-01-25',
      description: 'Explore the key principles of modern web design including dark mode, accessibility, and responsive design.',
      tags: ['Design', 'UX/UI', 'Best Practices'],
      url: '/posts/modern-web-design.html'
    }
  ]
})

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <div class="space-y-6">
    <a
      v-for="post in posts"
      :key="post.url"
      :href="post.url"
      class="group block p-8 rounded-2xl bg-white dark:bg-surface-900/50 border border-surface-200 dark:border-surface-800/50 hover:border-primary-300 dark:hover:border-primary-700 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300"
    >
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <time :datetime="post.date" class="text-sm font-medium text-surface-500 dark:text-surface-400 flex items-center">
          <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {{ formatDate(post.date) }}
        </time>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="text-xs font-medium px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900/50"
          >
            {{ tag }}
          </span>
        </div>
      </div>
      
      <h3 class="text-2xl font-bold text-surface-900 dark:text-surface-50 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {{ post.title }}
      </h3>
      
      <p class="text-surface-600 dark:text-surface-400 leading-relaxed mb-6">
        {{ post.description }}
      </p>
      
      <div class="flex items-center text-primary-600 dark:text-primary-400 text-sm font-semibold group-hover:translate-x-2 transition-transform">
        <span>Read article</span>
        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </a>
  </div>
</template>
