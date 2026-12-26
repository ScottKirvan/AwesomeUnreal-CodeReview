import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "AwesomeUnreal-CodeReview",
  description: "Zero-trust static code review, supply-chain safety, UE5 style, and repo health scorer for Unreal Engine plugins.",
  base: '/AwesomeUnreal-CodeReview/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Install & Use', link: '/getting-started' },
      { text: 'Guide', link: '/code-review' },
      { text: 'GitHub', link: 'https://github.com/ScottKirvan/AwesomeUnreal-CodeReview' }
    ],
    sidebar: [
      {
        text: 'Documentation',
        items: [
          { text: 'Install & Use', link: '/getting-started' },
          { text: 'Code Review Guide', link: '/code-review' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ScottKirvan/AwesomeUnreal-CodeReview' },
      { icon: 'discord', link: 'https://discord.gg/TN6XJSNK5Y' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © Scott Kirvan'
    }
  }
})
