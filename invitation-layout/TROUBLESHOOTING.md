# Troubleshooting Invitation Layout

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](invitation-layout.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Native heading/date/body/align/orientation/size mirror literal text and CSS values. No validation for empty fields, summary fixed PAPER INVITATION. Export currently rendered values as invitation-layout.json with title/date/body/align/orientation/size. It is not sending, booking or publishing an invitation. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
