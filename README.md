# AwesomeUnreal-CodeReview

Zero-trust static code review, supply-chain safety, UE5 style, and repo health scorer for Unreal Engine plugins.

> **Disclaimer — For Information & Entertainment Only:** All automated code reviews, scores, AI-agent indicators, and warnings are provided for informational and entertainment purposes only, with no guarantee of fitness or safety. Inspect source code yourself and use third-party plugins at your own risk.

## Run Locally

```bash
git clone https://github.com/ScottKirvan/AwesomeUnreal-CodeReview.git
cd AwesomeUnreal-CodeReview
npm ci
npx tsx scripts/vet-plugin.ts /path/to/plugin-checkout
```

Pass `--json` for machine-readable output, or `--meta` / `--tools` to include GitHub repo health and external tool reports (`clang-format`, `cppcheck`, `lizard`, `jscpd`, `gitleaks`, `osv-scanner`, `scorecard`).

## Run in GitHub Actions (Fork / Clone)

1. Fork or clone this repository into your own GitHub account.
2. Open **Actions → Code Review (Static Vet) → Run workflow**.
3. Enter any public GitHub `repo_url` (and optional `ref` / commit SHA).

The workflow runs in a read-only `ubuntu-latest` job (`contents: read`), posts the full breakdown to `$GITHUB_STEP_SUMMARY`, and uploads `code-review-report.json` as an artifact.

## Documentation

See the [Code Review Guide](https://www.scottkirvan.com/AwesomeUnreal-CodeReview/code-review) (or [`docs/code-review.md`](docs/code-review.md)) for the full scoring breakdown, per-check explanations, false positives/blind spots, and fork rules.
