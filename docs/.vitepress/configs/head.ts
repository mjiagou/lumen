import type { HeadConfig } from 'vitepress'

export const head: HeadConfig[] = [
  // ——— 基础图标与浏览器支持 ———
  ['link', { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' }],
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ['link', { rel: 'shortcut icon', href: '/favicon.ico' }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
  ['link', { rel: 'manifest', href: '/site.webmanifest' }],
  ['meta', { name: 'apple-mobile-web-app-title', content: '888467' }],
  ['meta', { name: 'theme-color', content: '#ffffff' }],
  ['meta', { name: 'msapplication-TileColor', content: '#da532c' }],

  // ——— 页面基础信息 ———
  ['meta', { name: 'keywords', content: '出海建站, 独立开发, 开发者工具, Docker 教程, Linux 运维, JSON 指南, Crontab 表达式, 888467' }],
  ['meta', { name: 'author', content: '888467' }],
  ['meta', { name: 'copyright', content: '888467.xyz © 2026 All Rights Reserved.' }],
  ['link', { rel: 'icon', href: '/favicon.ico' }],
  // ——— Open Graph 社交信息 ———
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:locale', content: 'zh-Hans' }],
  ['meta', { property: 'og:site_name', content: '888467' }],

  // ——— Twitter Cards ———
  ['meta', { name: 'twitter:card', content: '888467' }],

  // ——— SEO 辅助 ———
  ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
  ['meta', { name: 'google-site-verification', content: '' }]
]//谷歌站长验证 meta 标签 content 留空，请根据实际情况填写
