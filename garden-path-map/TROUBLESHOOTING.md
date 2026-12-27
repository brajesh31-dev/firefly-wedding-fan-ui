# Troubleshooting Garden Path Map

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](garden-path-map.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Native endpoints and closed-pond flag recompute shortest route on fixed invented undirected weighted graph; drawing highlights path and mock distance text. Closing pond removes adjacent edges; source=destination remains a zero-distance route even isolated. Unreachable distinct destination displays No route. This is a tiny fictional graph puzzle only, not actual route planning/navigation. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
