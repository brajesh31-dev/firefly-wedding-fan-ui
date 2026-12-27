# Troubleshooting Garden Memory

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](garden-memory.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Fixed eight word cards, second distinct reveal increments attempts; matched pair remains visible disabled, mismatch locks all until Close mismatch. Hide disabled for a single reveal; Restart clears attempts/open/matched and retains deck. Pure memory game. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
