import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "AwesomeUnreal-CodeReview",
  description: "TODO - Replace with your project description.",
  base: '/AwesomeUnreal-CodeReview/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'GitHub', link: 'https://github.com/ScottKirvan/AwesomeUnreal-CodeReview' }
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
