# Review the task behind a visual signal

Start with the surface, framework, top action, brand decisions and accepted exceptions. Use an existing project record when present. Never create a hidden history, migrate files or run hooks as part of an audit. For a screenshot evaluate visible hierarchy only. For a prototype exercise transitions with samples. For a running product check real outcomes with authorized test data. State what was skipped.

## Optional source pass

Run the existing Python scan first. For native patterns, mobile code or a second opinion on web source, use Node from the skill folder with a narrow, trusted project path:

    node scripts/optional/detect.cjs --list-rules
    node scripts/optional/detect.cjs /path/to/component --platform mobile --json

Choose web, mobile or universal where auto-detection is ambiguous. Exit 0 means below threshold, 2 means findings and 1 means error. Keep results local. Respect ignores, inspect relevant framework conventions, merge duplicate signals by component and symptom and cite file and line. Never turn detector output directly into edits. A scanner suggestion to record exceptions does not authorize a write.

## Evidence pairs

| Task | Reproduce and correct | Keep when justified |
|---|---|---|
| Sign in | Three equal buttons obscure the returning action. Throttle the request, tap twice and check request count. Name the primary action, show pending state and recover inline. | Required SSO choices and account recovery remain reachable. |
| Upload | Fail one of two files. A global retry may resend the success. Keep name, size and status per item, retry only the failure and announce the outcome. | An indeterminate stage is honest without byte progress. |
| Buy | A discount hides the payable price or the confirmation. Restore the full cost beside the action and verify the updated cart. | A branded gradient and a centered short title can both pass. |
| Undo | "Are you sure?" on a reversible action, or an optimistic change that stays after the server refuses. Force a failure and press twice. Restore the previous state, say so beside the object and act once. | Confirmation stays for irreversible, costly or shared effects. |
| Fill in | Password rules appear only after failing, paste is blocked, or the format lives in a placeholder. Paste a long password and type a date. Show rules and format first, allow paste and reveal. | A generic button is clear when its heading names the task. |
| Compare | Equal rows hide the difference, or the row name scrolls away. Scroll at 320 px. Offer differences only and keep the first column if data still fits. | Full tables where people audit every value. |
| Watch a number | Digits jump or roll on every refresh. Go 99 to 100, below zero, and through five quick changes. Settle on the last value with stable width and announce it once. | A single count-up on a rare milestone. |
| Wait | A percentage nobody measures, or "Done" before the save. Delay and then fail each stage. Use an indeterminate state and separate processing from saved. | A plain ring or dots when neither shape nor duration is known. |
| Go through steps | The main button moves between steps, or sits disabled with no reason. Leave a field empty and press it by keyboard. Keep its place, name the step and write what is missing beside it. | A disabled button is clear when the missing field is the only thing on screen. |
| Return | Open the tenth item and go back: the list restarts at the top or loses its filters. Restore position, filters and focus on that item. | Starting at the top after a new search or an explicit refresh. |
| Refresh | Known content is replaced by a skeleton, or new rows push the one about to be tapped. Throttle, then tap while it loads. Keep the saved copy marked "Updating…" and hold new rows behind a button. | Hiding a stale price, balance or seat until it is checked. |
| Navigate | Cross diagonally into a submenu, then test arrows, Escape and touch. Fix premature dismissal or a tiny hit area. Separate delete from save. | Cursor tolerance only applies to pointer travel. |
| Read | Try long labels, mixed numeric widths, enlarged text, RTL and dark mode. Preserve units and a stable reading edge. | Preserve intentional editorial alignment and accessible brand colors. |

For each surviving issue report task, observed evidence, consequence, smallest fix and a retest under the same conditions. Separate observed failure from predicted risk. Check native back behavior, safe areas, keyboard and reduced motion on mobile. On web check focus and URL navigation. Compare baseline and candidate on the same input before removing guidance or claiming improvement.

The optional detector is the MIT-licensed [Erkam Yaman source](https://github.com/erkamyaman/unslop-anything/tree/645fc9898720588c8d4a0d2c4ef3035bbaea280a/skills/unslop-anything), renamed to .cjs for module isolation. See [license](../scripts/optional/LICENSE).
