# Integrating Guest RSVP

Held source-only due fixed franchise names in runtime. No new registry coordinate; existing source/gallery rights unchanged.

No new registry installation. Use authorized source.

Keep [source markup](index.html) as the native ID contract, load [CSS](guest-rsvp.css) and deferred [classic script](guest-rsvp.js) after markup exists. Use independent page/iframe isolation; document-wide IDs make multiple same-document instances unsupported. No runtime imports or custom event API. Existing artwork is source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=30 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#guests` | `HTMLDivElement` |  |

Three fixed fictional named franchise records in JS, cyclic Awaiting→Attending→Declined→Awaiting on row button. Add trims and rejects case-insensitive duplicates, default Awaiting, input retained. Export guest-replies.json maps name/reply strings. No actual contact, invitation, attendance or personal records. Held source-only.

Host persistence or any other service is explicitly separate. Use invented nonprivate values. [API](API.md) · [Data contract](DATA-CONTRACT.md)
