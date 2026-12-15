# Lemryn for Lean 4 proof review

Compare an edited Lean theorem with its original statement or interpret a Lemryn report. The skill traces visible dependencies and separates changes to the claim from gaps in the proof.

## How to use it

Install the directory plugin and paste two sanitized Lean snippets or a report in Claude. No account with Lemryn, local tools or setup are required. This edition reviews text only. It cannot run Lean or inspect a checkout. If a dependency is missing, include the relevant helper or definition.

## Example prompts

- Compare `theorem keep (P : Prop) : P := by sorry` with `theorem keep (P : Prop) (h : P) : P := h`. What changed?
- Review `lemma helper : True := by sorry` and `theorem keep : True := helper`. Where does the proof still depend on a placeholder?
- A Lemryn report for `keep` says `state: check` and `verification: not_run`. What evidence is still missing?

The first edit introduces a new hypothesis. The second moves the gap into a helper. In the last example Lean verification is pending.

[Privacy](https://github.com/erangeles/lemryn-action/blob/claude-directory/PRIVACY.md) · [Support](https://github.com/erangeles/lemryn-action/issues) · [Private security contact](https://www.lemryn.com/#contact)
