<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const sidebarItems = computed(() => [
  {
    text: 'Webinar Marketing',
    items: [
      {
        text: 'Cara Meningkatkan Peserta Webinar 300% dengan Sistem Referral',
        link: '/posts/cara-meningkatkan-peserta-webinar-referral'
      },
      {
        text: '7 Tips Bikin Webinar yang Engage dan Viral Tanpa Iklan Berbayar',
        link: '/posts/tips-webinar-engage-viral-tanpa-iklan'
      }
    ]
  },
  {
    text: 'Live Shopping',
    items: [
      {
        text: 'Live Shopping: Tren Baru yang Ubah Cara Jualan Online di Indonesia',
        link: '/posts/live-shopping-trend-indonesia'
      }
    ]
  },
  {
    text: 'Teknologi & Tools',
    items: [
      {
        text: 'Cara Menggunakan AI Landing Page Builder untuk Webinar dalam 10 Menit',
        link: '/posts/ai-landing-page-builder-webinar'
      }
    ]
  },
  {
    text: 'Lead Generation',
    items: [
      {
        text: '5 Alasan Data Peserta Webinar Adalah Aset Berharga Bisnis Anda',
        link: '/posts/data-peserta-aset-berharga-bisnis'
      }
    ]
  }
])

const isActive = (link: string) => {
  const currentPath = page.value.relativePath.replace(/\.md$/, '')
  return currentPath === link.replace(/^\//, '')
}
</script>

<template>
  <div>
    <!-- Mobile Toggle -->
    <button
      @click="toggleSidebar"
      class="lg:hidden fixed bottom-6 right-6 z-50 p-3 bg-surface-900 dark:bg-white text-white dark:text-surface-900 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
      aria-label="Toggle sidebar"
    >
      <svg v-if="!isSidebarOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Sidebar Overlay (Mobile) -->
    <div
      v-if="isSidebarOpen"
      @click="toggleSidebar"
      class="lg:hidden fixed inset-0 bg-black/20 z-40"
    />

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed lg:sticky lg:top-24 z-40 h-[calc(100vh-4rem)] lg:h-[calc(100vh-6rem)] overflow-y-auto transition-transform duration-300',
        'w-full lg:w-64 bg-white dark:bg-surface-950 lg:bg-transparent lg:dark:bg-transparent',
        'lg:static lg:z-auto',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <nav class="p-0">
        <div
          v-for="(group, groupIndex) in sidebarItems"
          :key="groupIndex"
          class="mb-8"
        >
          <h3 class="text-xs font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider mb-4">
            {{ group.text }}
          </h3>
          <ul class="space-y-1">
            <li v-for="item in group.items" :key="item.link">
              <a
                :href="item.link + '.html'"
                :class="[
                  'block px-3 py-2 text-sm transition-colors',
                  isActive(item.link)
                    ? 'text-surface-900 dark:text-surface-50 font-medium'
                    : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50'
                ]"
              >
                {{ item.text }}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  </div>
</template>
