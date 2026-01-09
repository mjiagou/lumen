import type { DefaultTheme } from 'vitepress'

export const nav: DefaultTheme.NavItem[] = [
  {
    text: '<iconify-icon class="i-mr" icon="heroicons:rocket-launch" style="color:#20c997"></iconify-icon>首页',
    link: '/'
  },
  {
    text: '<iconify-icon class="i-mr" icon="heroicons:wrench-screwdriver" style="color:#3498db"></iconify-icon>运维教程',
    link: '/ops/docker-run-to-compose'
  },
  {
    text: '<iconify-icon class="i-mr" icon="heroicons:chat-bubble-left-right" style="color:#e74c3c"></iconify-icon>开发指南',
    link: '/dev/json-guide'
  },
  {
    text: '<iconify-icon class="i-mr" icon="heroicons:document-magnifying-glass" style="color:#f39c12"></iconify-icon>在线工具箱',
    link: 'https://888467.xyz',
    target: '_blank'
  }
]
