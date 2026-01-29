import { defineConfig } from 'vitepress'
import tailwindcss from "@tailwindcss/vite"

// https://vitepress.dev/reference/site-config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  title: "YukRame.in Blog",
  description: "yukrame.in best resources to optimize",
  themeConfig: {
    sidebar: [
      {
        text: 'Blog Posts',
        items: [
          {
            text: 'Getting Started with VitePress',
            link: '/posts/getting-started-vitepress'
          },
          {
            text: 'Tailwind CSS Integration Guide',
            link: '/posts/tailwind-css-integration'
          },
          {
            text: 'Modern Web Design Principles',
            link: '/posts/modern-web-design'
          }
        ]
      }
    ]
  }
})
