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

## AI Prompt: Full Plugin Code Review

Static analysis checks structure, capabilities, complexity, and Unreal conventions, but it cannot reason about architecture, runtime state, or gameplay logic. If you want an AI coding assistant to perform a full, rigorous code review on a plugin checkout, paste the prompt below:

````markdown
Perform a thorough, evidence-based code review of this Unreal Engine plugin. Inspect the `.uplugin`, `.Build.cs` files, C++ headers/sources (`.h`, `.cpp`), and any accompanying scripts or configuration files.

Look for real weaknesses across the codebase, including:
- **Runtime & logic bugs** (null dereferences, bounds/iterator bugs, `UObject`/GC lifetime & missing `UPROPERTY()`, threading/async races, replication/authority gaps, Editor vs. Shipping packaging traps)
- **Security & supply-chain risks** (unsafe process/network/file operations, hardcoded secrets, unvalidated inputs, unsafe deserialization)
- **Architecture & maintainability** (god classes, overly coupled modules, repeated/duplicated code, unclear ownership, missing cleanup or error handling)

Organize your review as:
1. **Executive Summary**
   - **What it does:** Brief overview of the plugin's purpose and architecture.
   - **What it does well:** Genuine strengths in design, safety, or Unreal idioms.
   - **What could be better:** Key structural, reliability, or maintainability themes.
2. **Prioritized Bugs & Suggestions**
   - A single prioritized list ordered by impact (**Critical → High → Medium → Low**).
   - For each item, include **Location** (`path/to/file:line`), **Issue / Weakness**, **Why it matters**, and a **Concrete Fix or Recommendation**.
````

## Next Steps

See the [Code Review Guide](/code-review) for the full scoring breakdown, per-check explanations, and known false positives and blind spots.
