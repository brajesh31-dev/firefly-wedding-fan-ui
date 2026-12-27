# Troubleshooting Event Timeline

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](event-timeline.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Two fixed invented sessions. Add trims name, uses start and duration; missing name/time or end beyond midnight rejected, overlap is allowed and each strict overlapping pair listed. Adjacent endpoints do not overlap. Chronological display, Undo pops latest inserted session and cannot remove initial two. Earlier error status may remain after accepted add. No actual calendar, invitation or notification. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
