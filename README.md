# Lemryn GitHub Action

Posts one comment on each Lean pull request saying:

- which theorem **statements** changed, and which changes only touched proofs
- when a statement was replaced by its **negation** (a disproof)
- any new `sorry` or `axiom`
- which declarations depend on what changed (blast radius)
- renames and moves that leave content unchanged

It also puts an inline warning on each flagged line (disproofs, changed statements and
definitions, new `sorry` or axioms) in the pull request's **Files changed** view, so reviewers see
it where they already read, even when the workflow only has a read-only token.

The comment is edited in place on every push, so a pull request only ever has one.

Every report ends with **Was this right? 👍 / 👎**. Reviewers answer without an account; votes and
optional notes go to the Lemryn maintainer, with only the repository, pull request and commit.

## Try it locally (free CLI)

From any Lean repository, compare two git revisions:

```sh
npx github:erangeles/lemryn-action main HEAD
```

Add `--markdown` for the pull request comment, or `--json` for the full analysis. Needs Node 20+.
Nothing is uploaded: it reads `.lean` files from your local git history.

## Setup

Add these two files. That is the whole setup: no app to install, no secrets, no policy changes,
and nothing leaves your CI.

`.github/workflows/lemryn.yml`

```yaml
name: Lemryn

on:
  pull_request:
    paths: ["**.lean"]

permissions:
  contents: read

concurrency:
  group: lemryn-${{ github.event.pull_request.number }}
  cancel-in-progress: true

jobs:
  analyze:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
        with:
          fetch-depth: 0
      - uses: erangeles/lemryn-action@v0
```

`.github/workflows/lemryn-comment.yml`

```yaml
name: Lemryn comment

on:
  workflow_run:
    workflows: [Lemryn]
    types: [completed]

permissions:
  contents: read
  pull-requests: write

jobs:
  comment:
    if: github.event.workflow_run.event == 'pull_request' && github.event.workflow_run.conclusion == 'success'
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
        with:
          fetch-depth: 0
      - uses: erangeles/lemryn-action@v0
```

## Why two workflows, and why it is safe

Most solution pull requests come from forks. A fork's `pull_request` run gets a read-only token,
so it cannot comment, and GitHub blocks `pull_request_target` on public repositories by default.
So the first workflow only analyzes, and the second, triggered by `workflow_run`, comments.

The second workflow runs your default branch's code with a token that can comment. It does not
trust anything from the first run. It looks the pull request up through the API, requires the pull
request's current head to be the commit the first run was for, and then reads the `.lean` files
itself. Pull request code is fetched as git objects and parsed as text. It is never checked out,
built, installed, or executed.

Many organizations require every action to be pinned to a commit hash (for example with [zizmor](https://docs.zizmor.sh/audits/#unpinned-uses)). Pin `erangeles/lemryn-action` to a release commit the same way: `erangeles/lemryn-action@<sha> # v0.2.1`.

## What it does not do

Lemryn reads source text. It does not run Lean, so it does not replace your build: kernel and
`lake build` results stay in your CI checks. Dependencies and blast radius follow names in
source (namespaces and `open` are resolved the way Lean resolves them), not a kernel dependency
graph.

## Inputs

| Input | Default | |
|---|---|---|
| `token` | `${{ github.token }}` | Token used to comment. Needs `pull-requests: write`. |
| `comment` | `auto` | `auto` comments from `workflow_run` and `pull_request_target` runs only. `true` always, `false` never. |
| `annotations` | `true` | `false` skips the inline warnings. |
| `feedback-url` | `https://app.lemryn.com` | Base URL for the 👍/👎 links. `false` removes them. |
| `comment-author` | `github-actions[bot]` | Only this account's report comment is ever edited. |

Output `status`: `REVIEW_REQUIRED`, `NO_CHECKS` (shown as "no flags"), `FAILED`, `VERIFIED`, or
`SKIPPED` when no `.lean` file changed.

## Source

`dist/index.cjs` is built from the Lemryn analyzer with esbuild. The comment format matches the
[Lemryn](https://www.lemryn.com) GitHub App.

## License

MIT
