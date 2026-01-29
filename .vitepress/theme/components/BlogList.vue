<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

interface Post {
  title: string
  date: string
  description: string
  tags: string[]
  url: string
}

const posts = ref<Post[]>([])
const searchQuery = ref('')

onMounted(async () => {
  posts.value = [
    {
      title: 'Cara Meningkatkan Peserta Webinar 300% dengan Sistem Referral',
      date: '2024-01-15',
      description: 'Pelajari strategi viral marketing yang membuat peserta webinar Anda berlomba mengajak teman. Tanpa effort promosi berlebihan.',
      tags: ['Webinar Marketing', 'Referral System', 'Viral Marketing'],
      url: '/posts/cara-meningkatkan-peserta-webinar-referral.html'
    },
    {
      title: 'Live Shopping: Tren Baru yang Ubah Cara Jualan Online di Indonesia',
      date: '2024-01-10',
      description: 'Dari TikTok Shop hingga Shopee Live, live shopping sedang booming. Bagaimana cara Anda memanfaatkannya untuk webinar bisnis?',
      tags: ['Live Shopping', 'E-commerce', 'Webinar'],
      url: '/posts/live-shopping-trend-indonesia.html'
    },
    {
      title: 'Cara Menggunakan AI Landing Page Builder untuk Webinar dalam 10 Menit',
      date: '2024-01-05',
      description: 'Tidak punya skill design atau coding? Tidak masalah. AI Landing Page Builder kami buatkan landing page profesional dalam hitungan menit.',
      tags: ['AI', 'Landing Page', 'Webinar', 'No-Code'],
      url: '/posts/ai-landing-page-builder-webinar.html'
    },
    {
      title: '5 Alasan Data Peserta Webinar Adalah Aset Berharga Bisnis Anda',
      date: '2023-12-28',
      description: 'Email dan nomor WhatsApp peserta webinar bukan sekadar kontak. Mereka adalah aset yang bisa menghasilkan revenue berkali-kali lipat.',
      tags: ['Lead Generation', 'Data Ownership', 'Email Marketing'],
      url: '/posts/data-peserta-aset-berharga-bisnis.html'
    },
    {
      title: '7 Tips Bikin Webinar yang Engage dan Viral Tanpa Iklan Berbayar',
      date: '2023-12-20',
      description: 'Pelajari strategi praktis untuk membuat webinar yang tidak hanya informatif, tapi juga membuat peserta betah dan ingin share ke teman.',
      tags: ['Webinar Tips', 'Engagement', 'Viral Marketing'],
      url: '/posts/tips-webinar-engage-viral-tanpa-iklan.html'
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

const filteredPosts = computed(() => {
  if (!searchQuery.value) return posts.value
  
  const query = searchQuery.value.toLowerCase()
  return posts.value.filter(post => 
    post.title.toLowerCase().includes(query) ||
    post.description.toLowerCase().includes(query) ||
    post.tags.some(tag => tag.toLowerCase().includes(query))
  )
})
</script>

<template>
  <div>
    <div class="mb-8">
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search articles..."
          class="w-full px-5 py-3 pl-12 rounded-xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 focus:border-primary-500 dark:focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all duration-300 text-surface-900 dark:text-surface-50 placeholder-surface-400 dark:placeholder-surface-500"
        />
        <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <p v-if="searchQuery" class="mt-2 text-sm text-surface-500 dark:text-surface-400">
        Found {{ filteredPosts.length }} {{ filteredPosts.length === 1 ? 'article' : 'articles' }}
      </p>
    </div>

    <div v-if="filteredPosts.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <a
        v-for="post in filteredPosts"
        :key="post.url"
        :href="post.url"
        class="group block p-6 rounded-2xl bg-white dark:bg-surface-900/50 border border-surface-200 dark:border-surface-800/50 hover:border-primary-300 dark:hover:border-primary-700 shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300"
      >
        <div class="flex flex-col gap-3">
          <time :datetime="post.date" class="text-xs font-medium text-surface-500 dark:text-surface-400 flex items-center">
            <svg class="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ formatDate(post.date) }}
          </time>
          
          <h3 class="text-lg font-bold text-surface-900 dark:text-surface-50 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            {{ post.title }}
          </h3>
          
          <p class="text-sm text-surface-600 dark:text-surface-400 leading-relaxed line-clamp-3">
            {{ post.description }}
          </p>
          
          <div class="flex flex-wrap gap-1.5 mt-auto">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="text-xs font-medium px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900/50"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </a>
    </div>

    <div v-else class="text-center py-12">
      <svg class="w-16 h-16 mx-auto text-surface-300 dark:text-surface-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p class="text-surface-500 dark:text-surface-400">No articles found matching your search.</p>
    </div>
  </div>
</template>
