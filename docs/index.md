---
layout: home

hero:
  name: "AwesomeUnreal-CodeReview"
  text: "Static Code Review for Unreal Engine Plugins"
  tagline: Zero-trust supply-chain safety, code quality, UE5 style, and repo health scoring — clone and run locally or in your own GitHub Actions.
  actions:
    - theme: brand
      text: Install & Use
      link: /getting-started
    - theme: alt
      text: Code Review Guide
      link: /code-review
    - theme: alt
      text: View on GitHub
      link: https://github.com/ScottKirvan/AwesomeUnreal-CodeReview
    - theme: alt
      text: Discord
      link: https://discord.gg/TN6XJSNK5Y

features:
  - icon: 🛡️
    title: Supply-Chain Safety
    details: Flags escaping symlinks, .uplugin shell hooks, unexpected binaries, dangerous C++ APIs, secrets, and known CVEs without ever invoking UBT or the Editor.

  - icon: ⚙️
    title: Code Quality & UE Style
    details: Scores complexity, duplication, formatting, static analysis, and Unreal Engine conventions (.uplugin, Build.cs, UCLASS/GENERATED_BODY, headers) across four 0–100 buckets.

  - icon: 🚀
    title: Clone & Run Anywhere
    details: Run locally from the CLI on any plugin checkout or fork/clone the repository to run static reviews in your own GitHub Actions workflow.
---

<!-- Begin Sponsors -->

<div align="center" style="margin-top: 3rem; margin-bottom: 2rem;">
<h2>Sponsors</h2>
 <a href="https://www.sabelhawk.com/" target="_blank">
    <img src="/sabelhawk_dark.png" alt="Sabelhawk Studios" width="300" class="sponsor-logo dark-only" />
    <img src="/sabelhawk_lite.png" alt="Sabelhawk Studios" width="300" class="sponsor-logo light-only" />
  </a>
  <h3>Please support open source software:</h3>
  <div style="display: flex; gap: 12px; justify-content: center; align-items: center; flex-wrap: wrap;">
  <a href="https://ko-fi.com/ScottKirvan" target="_blank">
    <img src="https://storage.ko-fi.com/cdn/kofi2.png?v=3" alt="Support on Ko-fi"  width="160"  />
  </a> &nbsp; &nbsp;
  <a href="https://github.com/sponsors/ScottKirvan" target="_blank">
    <img src="https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?style=for-the-badge&logo=github" height="36" />
  </a>
  </div>
  <br>
Thank you! Your help makes a real and direct difference.
</div>

<!-- End Sponsors -->
