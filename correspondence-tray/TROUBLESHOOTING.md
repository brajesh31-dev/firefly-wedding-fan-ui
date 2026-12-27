# Troubleshooting Correspondence Tray

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](correspondence-tray.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Four fixed invented letters initially in Inbox/Drafts/Filed. Move changes selected letter folder; same-folder request no-op, not snapshot. Successful move snapshots map; Undo restores prior map, disabled empty. Letter text remains fixed, summary always four. No sending, private email or real correspondence. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
