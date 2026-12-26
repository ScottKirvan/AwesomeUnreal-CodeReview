# Installing & Using AwesomeUnreal-CodeReview

AwesomeUnreal-CodeReview is designed to be cloned or forked so you can run static plugin reviews on your own machine or in your own GitHub Actions.

## Prerequisites

- **Node.js 20+** and **npm**
- **Git**

## Run Locally (CLI)

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/ScottKirvan/AwesomeUnreal-CodeReview.git
cd AwesomeUnreal-CodeReview
npm ci
```

2. Run the scanner against any local Unreal Engine plugin checkout:

```bash
npx tsx scripts/vet-plugin.ts /path/to/plugin-checkout
```

### CLI Options

| Flag | Description |
| --- | --- |
| `--json` | Emit the full `CodeReviewReport` JSON to stdout instead of a formatted summary |
| `--meta <repo-meta.json>` | Supply GitHub repo health metadata (license, push date, releases, contributors) |
| `--tools <tools.json>` | Supply external static tool counts (`clang-format`, `cppcheck`, `lizard`, `jscpd`, `gitleaks`, `osv-scanner`, `scorecard`) |

Example with JSON output:

```bash
npx tsx scripts/vet-plugin.ts /path/to/plugin-checkout --json > report.json
```

## Run in GitHub Actions (Fork or Clone)

To run the full pipeline — including `gitleaks`, `osv-scanner`, `clang-format`, `cppcheck`, `lizard`, `jscpd`, and OpenSSF Scorecard — in GitHub Actions:

1. **Fork or clone** `ScottKirvan/AwesomeUnreal-CodeReview` into your own GitHub account.
2. Open **Actions → Code Review (Static Vet) → Run workflow**.
3. Enter a public GitHub **`repo_url`** (for example, `https://github.com/owner/MyUnrealPlugin`) and an optional **`ref`** (branch, tag, or commit SHA; defaults to the default branch `HEAD`).

The workflow clones the target repository without submodules in a read-only job (`contents: read`), posts the full breakdown to `$GITHUB_STEP_SUMMARY`, and uploads `code-review-report.json` as a build artifact.

## Call from Another Workflow (Advanced)

If you already maintain a pipeline and want to invoke the scanner directly via `workflow_call`, you can pin a release tag:

```yaml
jobs:
  vet:
    uses: ScottKirvan/AwesomeUnreal-CodeReview/.github/workflows/vet.yml@v1.0.0
    with:
      repo_url: https://github.com/owner/MyUnrealPlugin
      ref: main
```

## Next Steps

See the [Code Review Guide](/code-review) for the full scoring breakdown, per-check explanations, and known false positives and blind spots.
