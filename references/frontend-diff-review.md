# Frontend diff review

Use when the request includes code cleanup, or for the code introduced by the current UI change. Review the relevant diff against its base. Identify the existing public behavior, state transitions and accessibility requirements before simplifying.

- Remove comments that narrate the syntax, duplicated bookkeeping, needless one-caller wrappers and branches that a verified invariant already excludes. Keep comments that explain browser workarounds, accessibility decisions, state ordering or the evidence for a trade-off.
- Keep boundary validation, failure and empty states, fallback behavior, and checks that protect concurrent or asynchronous transitions. Prove a branch is unreachable from the supported entry points before removing it. Before deleting a file, export, class or asset, search for its name as text too: routes, templates, config, tests, CMS content and names built from strings use code without importing it.
- Run relevant checks before and after where possible. Verify affected mouse, touch and keyboard paths, focus restoration and component names. Report the precise behavior and any environment you could not check.

For an existing `@ui-sdk/*` project, or when the user selects UI SDK for an interactive component, consult the [UI SDK guide](https://github.com/vercel-labs/ui/blob/e37003dd3cfd69cc9dd5deb24386a63473ab93f6/packages/core/skills/ui-sdk/SKILL.md). Match existing primitives for keyboard navigation, focus, dismissal, selection and ARIA. Check package stability and browser and framework support before selecting it for a new project.

Adapted from [Vercel's code cleanup guide](https://github.com/vercel-labs/ui/blob/e37003dd3cfd69cc9dd5deb24386a63473ab93f6/.agents/skills/ui-sdk-unslop/SKILL.md).

## Finished screen, unfinished product

Generated apps often look complete while the browser is trusted with decisions it should not make. While reading the interface code, note these once, with file and line, and hand them to code or security review. Do not fix them as part of a visual cleanup unless asked:

- A price, total, discount or role taken from the client; an admin screen that is only hidden.
- A private key, or a public-prefixed variable holding one, in client code. Never copy its value into the report.
- User text rendered as HTML; an upload checked only by its extension.
- A submit handler with no pending state, so two taps create two records.
- Server error text shown as is; a success message displayed before the server confirms.
- A paid or AI call with no limit, timeout or bounded retry.

This is a list of leads, not an audit. Confirm each one before calling it a vulnerability.

## PR / branch interface regression review

When reviewing a branch, PR or uncommitted UI diff rather than a whole codebase (adapted from [Jakub Krehel's `interface-review` and `break`](https://github.com/jakubkrehel/skills)):

- Scope findings strictly to surfaces affected by the diff. Report regressions introduced by the change across accessibility, layout, typography, color, motion and product copy, without auditing untouched screens.
- Separate visual/interaction findings from general correctness/security code review (name a non-UI bug once and defer it to code review).
- For any critical modified component, stress-test it against hostile states before signing off: very long unbroken strings, empty and high-count lists, broken images, `360px` width, `200%` text zoom, dark mode and `prefers-reduced-motion: reduce`.
