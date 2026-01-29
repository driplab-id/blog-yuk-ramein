<script setup lang="ts">
import { useData } from 'vitepress'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import BlogList from './components/BlogList.vue'
import Sidebar from './components/Sidebar.vue'
import TableOfContents from './components/TableOfContents.vue'

// https://vitepress.dev/reference/runtime-api#usedata
const { site, frontmatter } = useData()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-surface-50 dark:bg-surface-950 transition-colors duration-300">
    <Navbar />
    
    <main class="flex-1">
      <!-- Home Page -->
      <div v-if="frontmatter.home" class="relative overflow-hidden">
        <!-- Background Elements -->
        <div class="absolute inset-0 overflow-hidden">
          <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
          <div class="absolute top-20 -left-20 w-60 h-60 bg-primary-400/10 rounded-full blur-3xl animate-float" style="animation-delay: 2s;"></div>
          <div class="absolute bottom-20 right-20 w-40 h-40 bg-primary-600/10 rounded-full blur-3xl animate-float" style="animation-delay: 4s;"></div>
        </div>

        <div class="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div class="max-w-4xl mx-auto text-center animate-fade-in">
            <div class="inline-flex items-center px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800 mb-8">
              <span class="w-2 h-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
              <span class="text-sm font-medium text-primary-700 dark:text-primary-300">Welcome to YukRame.in</span>
            </div>
            
            <h1 class="text-5xl md:text-7xl font-bold text-surface-900 dark:text-surface-50 mb-6 tracking-tight">
              {{ site.title }}
            </h1>
            
            <p class="text-xl md:text-2xl text-surface-600 dark:text-surface-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              {{ site.description }}
            </p>
            
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a href="/markdown-examples.html" class="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-primary-500/25 transition-all duration-300 transform hover:-translate-y-1">
                Explore Markdown
              </a>
              <a href="/api-examples.html" class="w-full sm:w-auto px-8 py-4 bg-surface-100 dark:bg-surface-800 hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-900 dark:text-surface-50 font-semibold rounded-xl border border-surface-200 dark:border-surface-700 transition-all duration-300 transform hover:-translate-y-1">
                View API Examples
              </a>
            </div>

            <!-- Features Grid -->
            <div class="grid md:grid-cols-3 gap-6 mt-16">
              <div class="p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up" style="animation-delay: 0.1s;">
                <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 mx-auto">
                  <svg class="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-2">Markdown Support</h3>
                <p class="text-surface-600 dark:text-surface-400 text-sm">Beautiful markdown rendering with syntax highlighting</p>
              </div>
              
              <div class="p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up" style="animation-delay: 0.2s;">
                <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 mx-auto">
                  <svg class="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-2">API Examples</h3>
                <p class="text-surface-600 dark:text-surface-400 text-sm">Interactive examples showcasing VitePress runtime APIs</p>
              </div>
              
              <div class="p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 shadow-sm hover:shadow-md transition-all duration-300 animate-slide-up" style="animation-delay: 0.3s;">
                <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 mx-auto">
                  <svg class="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-2">Dark Mode</h3>
                <p class="text-surface-600 dark:text-surface-400 text-sm">Beautiful dark mode with smooth transitions</p>
              </div>
            </div>

            <!-- Blog Posts Section -->
            <div class="mt-24">
              <h2 class="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-8 text-center">Latest Posts</h2>
              <BlogList />
            </div>
          </div>
        </div>
      </div>

      <!-- Content Page -->
      <div v-else class="min-h-screen bg-surface-50 dark:bg-surface-950">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="flex gap-8">
            <Sidebar />
            
            <div class="flex-1 min-w-0">
              <div class="max-w-4xl">
                <a href="/" class="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors mb-8 group">
                  <svg class="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </a>
                
                <article class="markdown-content">
                  <Content />
                </article>
              </div>
            </div>

            <TableOfContents />
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
