# Troubleshooting Evening Journal

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](evening-journal.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Add requires date and trimmed title/body, IDs monotonic. Sort visible rows by date then ID. Edit loads fields, Save modifies same record and returns Add mode; deletion pushes record to history and cancels edit if same record. Undo restores most recent deleted record only, not additions/edits. Export evening-journal.json sorted array; empty export allowed. Earlier validation status can persist. Fictional notes only. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
