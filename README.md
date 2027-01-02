# dmezures.com redesign (Bandzoogle)

Separate from the Tots Mots app. Makes the Bandzoogle site match the approved ChatGPT design.
Bandzoogle keeps running the music, cart, checkout, memberships, mailing list and contact form entries.

## See it on this computer
From this folder in Command Prompt: `node preview.mjs`, then open http://localhost:5199
(read-only: cart, log-in and forms can't send from the preview).

## Put it on the site
1. Get the latest files with `git pull --ff-only`, commit your changes on `main`, then publish with `node publish.mjs` (needs the public GitHub repo `dmezures-site` with Pages turned on for `main`).
2. Copy the line in `paste-into-bandzoogle.txt` into Bandzoogle: Edit Content > Pages > Site-wide settings > Headers & Metatags. Save.
3. Visitors see no change. Open https://dmezures.com/?look=new to see it (`?look=old` turns it off).
4. Test an add-to-cart, a free download, the mailing list, the booking form and member log-in.
5. Launch: change `data-live="no"` to `data-live="yes"` in Bandzoogle. Undo: change it back, or delete the line.

## Page addresses
New pages show at addresses like `/?view=weddings`. For cleaner addresses that Google can list, create a page in
Bandzoogle named e.g. `weddings`, then add `data-pages="weddings"` to the pasted line (comma-separate several).

## Adding music
Add tracks to the players on the Library page. In the artist field, a comma list (`calm, slowtempo, r&b`) becomes
searchable tags; a single name shows as the artist. "World On Fire" on the home and Music pages comes from the Listen page album.

## Files
`src/reference.css` and `src/pages.json` are the approved design's styles and wording, `src/site.css` fits them to Bandzoogle,
`src/library.css` is the track list, `src/dmezures.src.js` is the behaviour. `node build.mjs` combines them into `dmezures.js`.

## Featured release cards
The list is `ALBUMS` near the top of `src/dmezures.src.js` (name, Apple Music id, text, cover). An album with the same name on the
Bandzoogle Listen page plays from Bandzoogle, with its buy button; the others play in Apple Music's player.

## Licensing, membership and DJ
Live since Dec 31, 2026. To hide it all, add `data-shop="off"` to the pasted Bandzoogle line.

- `src/commerce.config.json`: every price, limit, agreement version, product link and membership link. Change them here only.
- `src/commerce-core.js`: eligibility, pricing and search rules. `src/commerce-ui.js`, `src/commerce.css`: pages, license picker, filters and inquiry questions.
- License checkout: put the addresses of the two shared Bandzoogle products under `checkout.products`. Until both are there, the site says checkout opens soon.
  The buyer sends the project details and acceptance through the contact form, then gets the pay button. Check the registration before sending a WAV.
- Membership: the $19 tier's ID in `monthly.tierId`, the $190 yearly payment link in `yearly.checkoutUrl`, then `enabled: true`.
- Older library tracks: `src/approved-tracks.json` lists the Bandzoogle track IDs sold under the same licenses. Titles, descriptions, BPM and ISRC codes are read from each track's own page, so edits there need no new build.
- Detailed recordings: `src/catalogue.json` is public and holds only recordings marked Yes under "Approved to publish" in the master sheet. Never add any other row, a master file or a private link.
- After a change: `node build.mjs`, then `node publish.mjs`. The tests and unused checkout service are kept outside this repository.

## Music worlds (Experiences)
`WORLDS` near the top of `src/dmezures.src.js` lists the pages under Experiences: /listen, /drastik-mezures and /a-drastic-christmas.
Each gets a menu link, a card on the Experiences page and a header image made from its album artwork (`images/onfire.jpg`, `drastik.jpg`, `christmas.jpg`, placed in `src/site.css`).
Edit a page's opening text in Bandzoogle and the header follows, as long as its heading stays the same. `held` in `src/commerce.config.json` hides the old per-track buy buttons of recordings that are not cleared yet; an approved track gets its License button instead.
