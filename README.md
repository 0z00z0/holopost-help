# Holopost help

The user guide for Holopost: https://holopost-hjelp.0z0.xyz, Norwegian at `/` and English at `/en/`. Built with
Starlight; Netlify builds and publishes `main`.

- Text: `content/nb.md` and `content/en.md`, one `@@ page | title | description | also called` block per page.
  Links are `[text](@section/page#anchor)`, pictures `![description](img:name)`.
- Menu: the order of the blocks. Fixed addresses for the application: `content/views.json`, served as `/f1/<view>`.
- `npm run build` stops on a broken link, a view without a page, or a page or anchor in one language only.
- From an application checkout: `node scripts/shortcuts.mjs <checkout>` remakes the shortcut tables, and
  `npm run check:names -- <checkout>` lists names in bold that the application does not use.
- Pictures: `node scripts/shots.mjs <checkout> <program>` takes them from the demo edition (Windows).

## Style

Norwegian: short imperative sentences as in Norwegian manuals ("Velg …", "Trykk …"), no "du" where an imperative
does, no literal translation of English terms, no invented words. Buttons and settings are written in bold, exactly
as on screen; keys as `Ctrl`+`N`.

English: British English, imperative mood, one step per sentence, no filler. The same rules for names and keys.

Each page: what the view is for, the steps, the shortcuts, links to related pages.

Proprietary, all rights reserved.
