# Use Festival Clock

Open [the illustrated source](index.html) from a fresh reload. Use fictional inputs only.

1. fill `#time` with `00:30` → `#readout` text `01:00 · same day`.
2. fill `#offset` with `-60` → `#readout` text `23:30 · previous day`.
3. click `#reset` → `#readout` text `00:15 · next day`.

Native time and offset -180..180 minutes determine mock time modulo one day; textual previous/same/next day and decorative hands update. Blank time returns without redraw, so previous readout stays visible. Restore sets 23:45 and +30. Not current local time, timezone system or real scheduling prediction.

No real communications, invitations, payment, bookings, geographic navigation or device actions. [Testing](TESTING.md)
