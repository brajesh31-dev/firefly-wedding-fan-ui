# Troubleshooting Envelope Fit

| Symptom | Review |
|---|---|
| Initial model absent | Check [source markup](index.html), [script](envelope-fit.js) and load order. |
| Programmatic edit unchanged | Dispatch actual native input/change/click event; assignment alone does not dispatch. |
| Unexpected model state | Four invented dimension sliders and Rotate checkbox swap letter width/height only. Centered SVG rectangles share scale from maximum dimensions; Fits when both letter axes <= envelope axes. Equality fits. This is abstract rectangular geometry, not real postal/product manufacture guidance. |
| Reload clears records | Expected ephemeral source behavior. |
| Source art missing | Existing authorized source asset is distinct from new strict package. |

Report exact revision/browser/viewport and action, expected and observed text, using only invented inputs. [Testing](TESTING.md)
