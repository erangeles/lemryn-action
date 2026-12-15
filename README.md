# Lemryn for Lean 4

Lemryn helps Claude compare an edited Lean proof with the original theorem. It reports changes to statements and assumptions, traces unresolved dependencies and can ask Lean to check the target module.

## Getting started

Install the plugin and open a trusted Lean 4 Git checkout. You need Git, Node.js with npm and npx, and network access to download the [Lemryn CLI](https://github.com/erangeles/lemryn-action). For compilation, install the project's Lean toolchain and Lake dependencies.

Ask Claude to “Find an open theorem with Lemryn and show me its statement before editing.” To review an existing change, provide the theorem name and the baseline commit. Ask Claude to explain any changed assumptions and report whether Lean actually ran.

Static comparisons do not establish mathematical equivalence. Lake can execute project code. Only authorize compilation in a trusted checkout.

## Data and support

No Lemryn account is needed. Checks run locally by default. Downloading the CLI contacts GitHub and may contact npm. Optional sync sends a summary to Lemryn only when enabled. Review the preview before sharing. Report problems in [GitHub issues](https://github.com/erangeles/lemryn-action/issues).
