# Lemryn GitHub Action

Posts one comment on each Lean pull request saying:

- which theorem **statements** changed, and which changes only touched proofs
- when a statement was replaced by its **negation** (a disproof)
- any new `sorry` or `axiom`
- which declarations depend on what changed (blast radius)
- renames and moves that leave content unchanged

The comment is edited in place on every push, so a pull request only ever has one.

## Setup

Add `.github/workflows/lemryn.yml`:

```yaml
name: Lemryn

on:
  pull_request_target:
    types: [opened, synchronize, reopened]
    paths: ["**.lean"]

permissions:
  contents: read
  pull-requests: write

concurrency:
  group: lemryn-${{ github.event.pull_request.number }}
  cancel-in-progress: true

jobs:
  report:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: erangeles/lemryn-action@v0
```

That is the whole setup: no app to install, no secrets, and nothing leaves your CI.

## Why `pull_request_target`, and why it is safe here

Most solution pull requests come from forks, and a fork's `pull_request` run gets a read-only
token that cannot comment. `pull_request_target` runs the workflow from your base branch with a
token that can.

The usual risk with `pull_request_target` is checking out and **running** the pull request's
code with that token. This Action never does: `actions/checkout` above checks out your base
branch, and Lemryn fetches the pull request head as git objects and reads its `.lean` files as
text. Nothing is built, installed, or executed from the pull request.

To be stricter still, pin the Action to a commit SHA instead of `@v0`.

## What it does not do

Lemryn reads source text. It does not run Lean, so it does not replace your build: kernel and
`lake build` results stay in your CI checks. Dependencies and blast radius follow names in
source (namespaces and `open` are resolved the way Lean resolves them), not a kernel dependency
graph.

## Inputs

| Input | Default | |
|---|---|---|
| `token` | `${{ github.token }}` | Token used to comment. Needs `pull-requests: write`. |
| `comment` | `true` | `false` writes the report to the job summary only. |
| `comment-author` | `github-actions[bot]` | Only this account's report comment is ever edited. |

Output `status`: `REVIEW_REQUIRED`, `NO_CHECKS` (shown as "no flags"), `FAILED`, `VERIFIED`, or
`SKIPPED` when no `.lean` file changed.

## Source

`dist/index.cjs` is built from the Lemryn analyzer with esbuild. The comment format matches the
[Lemryn](https://www.lemryn.com) GitHub App.

## License

MIT
