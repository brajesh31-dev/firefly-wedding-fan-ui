# Use Evening Journal

Open [the illustrated source](index.html) from a fresh reload. Use fictional inputs only.

1. click `#save` → `#summary` text `1 NOTES`.
2. named `Edit 1` → `#save` text `Save edit`.
3. fill `#body` with `Revised quiet note.` → `#summary` text `1 NOTES`.
4. click `#save` → `#save` text `Add note`.
5. named `Delete 1` → `#summary` text `0 NOTES`.
6. click `#undo` → `#summary` text `1 NOTES`.

Add requires date and trimmed title/body, IDs monotonic. Sort visible rows by date then ID. Edit loads fields, Save modifies same record and returns Add mode; deletion pushes record to history and cancels edit if same record. Undo restores most recent deleted record only, not additions/edits. Export evening-journal.json sorted array; empty export allowed. Earlier validation status can persist. Fictional notes only.

No real communications, invitations, payment, bookings, geographic navigation or device actions. [Testing](TESTING.md)
