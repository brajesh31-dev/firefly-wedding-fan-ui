# Troubleshooting Garden Lantern Grid

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](garden-lantern-grid.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Twelve slots and supply four gold/four rose; clicking uses selected kind or Remove. Same-kind no-op, cap rejection leaves map/history intact; valid placement snapshots prior map, reset also snapshots (even empty), Undo restores prior snapshot. Stock and summary derive from current map, status can remain stale. No real lighting/equipment or construction. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
