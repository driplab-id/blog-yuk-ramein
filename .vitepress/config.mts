import { defineConfig } from 'vitepress'
import tailwindcss from "@tailwindcss/vite"

// https://vitepress.dev/reference/site-config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  title: "YukRame.in Blog",
  description: "Platform Watch Party Viral - Tips & Strategi Webinar yang Efektif",
  themeConfig: {
    sidebar: [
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
    ]
  }
})
