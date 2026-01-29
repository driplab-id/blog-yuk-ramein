<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Heading {
  id: string
  text: string
  level: number
}

const headings = ref<Heading[]>([])
const activeHeading = ref('')

const getHeadings = () => {
  const elements = document.querySelectorAll('.markdown-content h1, .markdown-content h2, .markdown-content h3')
  const headingsList: Heading[] = []

  elements.forEach((element) => {
    const el = element as HTMLElement
    const id = el.id || el.textContent?.toLowerCase().replace(/\s+/g, '-')
    if (id) {
      el.id = id
      headingsList.push({
        id,
        text: el.textContent || '',
        level: parseInt(el.tagName[1])
      })
    }
  })

  headings.value = headingsList
}

const scrollToHeading = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const offset = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })

    activeHeading.value = id
  }
}

const handleScroll = () => {
  const scrollPosition = window.scrollY + 100

  for (let i = headings.value.length - 1; i >= 0; i--) {
    const heading = headings.value[i]
    const element = document.getElementById(heading.id)
    if (element) {
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset
      if (scrollPosition >= elementTop) {
        activeHeading.value = heading.id
        break
      }
    }
  }
}

onMounted(() => {
  getHeadings()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav class="hidden xl:block sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto">
    <div class="w-56">
      <h4 class="text-xs font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider mb-4">
        On this page
      </h4>
      <ul class="space-y-2">
        <li
          v-for="heading in headings"
          :key="heading.id"
          :class="[
            'text-sm transition-colors cursor-pointer',
            heading.level === 1 ? 'font-medium' : '',
            activeHeading === heading.id
              ? 'text-surface-900 dark:text-surface-50 font-medium'
              : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-50'
          ]"
          :style="{ paddingLeft: `${(heading.level - 1) * 12}px` }"
          @click="scrollToHeading(heading.id)"
        >
          {{ heading.text }}
        </li>
      </ul>
    </div>
  </nav>
</template>
