# Ankur & Deepti · Wedding Invitation

The Midnight Garden invitation (palace doors opening on the Ganesha gate, a floral wreath, a vine of events)
in two colour schemes, sharing one set of details, one RSVP sheet and one music track.

| Path | Colour scheme |
|---|---|
| `/` | Chooser: pick a version |
| `/1/` | Midnight Sapphire: indigo night, gold, rose |
| `/2/` | Ivory Dawn: ivory and champagne, gold, plum (light) |

## Change the layout or colours
The pages are generated: edit **`src/template.html`** (layout, shared by all four) or **`src/themes.py`** (colours),
then run `python3 src/build.py`. Don't edit `1/`–`4/` directly; the next build overwrites them.

## Edit details
Everything (names, families, events, times, venue, closing) is in **`shared/data.js`**. Change it once and all five designs update.

## RSVP → Google Sheet
Follow **`rsvp-google-sheet/SETUP.md`** (about 5 minutes), then paste the web-app URL into `rsvpEndpoint` in `shared/data.js`.
Until then the form runs in preview mode and nothing is saved.

## Music
The track is **`assets/music.mp3`** (Tum Prem Ho, flute, trimmed to start at 0:09); replace it to change the music. A music button appears automatically in every design, and the music starts on the guest's
first tap (browsers block sound before a tap). The event videos have no audio track at all.

## Preview locally
```
cd ~/wedding-invite && python3 -m http.server 8850
```
then open http://localhost:8850

## Publish and use your own domain
The site is plain static files, so any static host works:
- **Netlify:** drag this folder onto https://app.netlify.com/drop, then Domain settings → Add custom domain.
- **GitHub Pages / Cloudflare Pages / Vercel:** deploy the folder as-is.

To make one design the home page of your domain, copy its `N/index.html` over the root `index.html` and change
`../shared/`, `../assets/` paths to `shared/`, `assets/` (or ask Claude to do it).

## Personal links for each guest
Add `?to=` and the guest's name to any link, e.g. `https://ankurdeepti.com/?to=Sharma%20Family` (use `%20` for spaces).
The seal then reads "Dear Sharma Family," and their RSVP name is pre-filled.

## Subtle extras
Switch any of them off in `shared/data.js` → `extras` (set to `false`): personal greeting, name glint, tap sparkles,
rolling countdown, hero parallax, gold progress thread, music-button bars, scratch-to-reveal muhurat,
full-screen event viewer, fireworks.
