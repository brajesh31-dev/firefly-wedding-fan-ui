# Troubleshooting Guest RSVP

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](guest-rsvp.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Three fixed fictional named franchise records in JS, cyclic Awaiting→Attending→Declined→Awaiting on row button. Add trims and rejects case-insensitive duplicates, default Awaiting, input retained. Export guest-replies.json maps name/reply strings. No actual contact, invitation, attendance or personal records. Held source-only. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
