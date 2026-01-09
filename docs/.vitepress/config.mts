import { defineConfig } from 'vitepress'
import { groupIconVitePlugin } from 'vitepress-plugin-group-icons'
import llmstxt from 'vitepress-plugin-llms'
import Lumenpkg from '@theojs/lumen/package.json' with { type: 'json' }
import { head, markdown, nav, search, sidebar, socialLinks, transformPageData } from './configs'

const Lumenversion = `v` + Lumenpkg.version
const baseUrl = 'https://blog.888467.xyz/'

export default defineConfig({
  // 站点名称
  title: '888467 出海建站指南',

  // 站点介绍
  description: '专注为出海独立开发者提供高效的技术解决方案。包含 Docker 运维、Linux 常用命令、JSON 数据处理及各类开发工具的使用教程。888467.xyz 官方知识库。',

  // 站点语言
  lang: 'zh-Hans',

  // 开启后网址后缀无'html'
  cleanUrls: true,

  // 最后更新时间戳
  lastUpdated: true,

  // 是否将 meta 信息提取为单独的 chunk
  metaChunk: true,

  // 站点地图
  sitemap: { hostname: baseUrl },

  // 网站头部
  head,

  // markdown 配置
  markdown,

  // 动态生成 meta 标签和 JSON-LD 数据
  transformPageData,

  // vue 配置
  vue: {
    template: {
      compilerOptions: { isCustomElement: (tag) => tag === 'iconify-icon' }
    }
  },

  // vite 配置
  vite: {
    plugins: [
      // @ts-ignore: 使用 rolldown-vite 时类型不兼容 vite，但运行正常
      groupIconVitePlugin({
        customIcon: {
          按需导入: 'logos:typescript-icon',
          全量导入: 'logos:typescript-icon',
          单独导入: 'logos:typescript-icon',
          svg: 'logos:svg',
          image: 'vscode-icons:file-type-image',
          '.vitepress': 'https://vitepress.dev/vitepress-logo-mini.svg',
          iconify: 'https://i.theojs.cn/logo/iconify.svg'
        }
      }), // @ts-ignore
      llmstxt({})
    ]
  },

  themeConfig: {
    // 站点标题
    siteTitle: `Lumen <code class="VPBadge tip">${Lumenversion}</code>`,

    // Logo
    logo: {
      src: 'https://i.theojs.cn/logo/lumen-logo-mini.svg',
      width: 24,
      height: 24,
      alt: 'lumen',
      fetchpriority: 'high'
    },

    // 修改链接
    editLink: { pattern: 'https://github.com/mjiaguo/lumen-blog-888467-10/edit/main/docs/:path', text: '为此页提供修改建议' },

    // 目录设置
    outline: 'deep', // 索引级别
    outlineTitle: '本页目录', // 目录文本

    // 上次更新
    lastUpdatedText: '最后更新于',

    // 文章翻页
    docFooter: { prev: '上一篇', next: '下一篇' },

    // 移动端 - 返回顶部
    returnToTopLabel: '返回顶部',

    // 移动端 - menu
    sidebarMenuLabel: '文章',

    // 主题模式切换
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    darkModeSwitchLabel: '主题模式',

    // markdown 外部链接图标
    externalLinkIcon: true,

    // 语言切换
    langMenuLabel: '切换语言',

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '运维教程', link: '/ops/docker-run-to-compose' },
      { text: '开发指南', link: '/dev/json-guide' },
      // 关键：给工具站导流的按钮
      { text: '🚀 在线工具箱', link: 'https://888467.xyz', target: '_blank' }
    ],

    // 侧边栏
    sidebar: [
      {
        text: '运维效率',
        items: [
          { text: 'Docker Run 转 Compose', link: '/ops/docker-run-to-compose' },
          { text: 'Linux Crontab 表达式指南', link: '/ops/crontab-guide' }
        ]
      },
      {
        text: '开发必修',
        items: [
          { text: 'JSON 处理大全', link: '/dev/json-guide' },
          { text: 'UUID vs ULID', link: '/dev/uuid-vs-ulid' }
        ]
      }
    ],
    // 社交链接
    socialLinks: [
    { icon: 'github', link: 'https://github.com/mjiaguo/lumen-blog-888467-10' }],
    // 搜索配置
    search: { provider: 'algolia', options: search },

    // 404 配置
    notFound: {
      title: '找不到页面',
      quote: '页面不见了，也许它去找寻新的冒险了！',
      linkLabel: '返回首页重新探索',
      linkText: '返回首页',
      code: '404'
    }
  }
})
