# Use Guest RSVP

Open [the illustrated source](index.html) from a fresh reload. Use fictional inputs only.

1. fill `#name` with `Sample guest` → `#summary` text `3 GUESTS`.
2. click `#add` → `#summary` text `4 GUESTS`.
3. named `Sample guest · Awaiting` → `#tally` text `2 Awaiting · 2 Attending · 0 Declined`.
4. named `Sample guest · Attending` → `#tally` text `2 Awaiting · 1 Attending · 1 Declined`.

Three fixed fictional named franchise records in JS, cyclic Awaiting→Attending→Declined→Awaiting on row button. Add trims and rejects case-insensitive duplicates, default Awaiting, input retained. Export guest-replies.json maps name/reply strings. No actual contact, invitation, attendance or personal records. Held source-only.

No real communications, invitations, payment, bookings, geographic navigation or device actions. [Testing](TESTING.md)
