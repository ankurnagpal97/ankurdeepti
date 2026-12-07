# Ankur & Deepti · Wedding Invitation

Four invitation sets, one per guest list. Each shows only its own events, venues and RSVP options.

| Link | Who it's for | Events |
|---|---|---|
| `https://ankurdeepti.com/` (same as `/groom/`) | Groom side, all events | 17th (Mehendi & Lade, DJ & Pajama Party), 18th, 19th |
| `https://ankurdeepti.com/groom-wedding/` | Groom side, wedding only | 18th & 19th |
| `https://ankurdeepti.com/groom-19/` | Groom side, 19th only | Sehra Bandhan & Baraat, Pheras, Grand Reception |
| `https://ankurdeepti.com/reception/` | Reception only | Grand Reception, 19 Jan, 8:30 PM (countdown & scratch card point at the reception) |
| `https://ankurdeepti.com/wedding-vijayawada/` | Wedding + Vijayawada | 18th & 19th (Luxe Nimantrana) + Post-Wedding Reception 22 Jan, 7 PM, King's Cuisine Restaurant, Vijayawada |
| `https://ankurdeepti.com/vijayawada/` | Vijayawada only | Post-Wedding Reception 22 Jan, 7 PM (opening, scratch card & countdown stay on the wedding) |
| `https://ankurdeepti.com/bride-wedding/` | Bride side, wedding only | 18th & 19th |
| `https://ankurdeepti.com/bride/` | Bride side, all events | 16th Pre-Wedding Reception & 17th Mehendi at Nakshatra Celebration & Resorts (Hinganghat), then 18th & 19th |

Main links use **Midnight Sapphire**. Every set is also published in **Ivory Dawn** under `/ivory/…`
(e.g. `https://ankurdeepti.com/ivory/bride/`). To make Ivory Dawn the main theme, swap the two theme names at the top of `src/build.py`.

Each RSVP row in the Google Sheet records which set the guest used (the "Design" column).
Add `?to=Name` to any link for a personal greeting, e.g. `https://ankurdeepti.com/bride/?to=Sharma%20Family`.

## Change the layout, events or sets
- Events, venues and which set shows which events: **`shared/data.js`** (`allEvents`, `venues`, `sets`).
- Layout: **`src/template.html`**; colours: **`src/themes.py`**. Then run `python3 src/build.py`.
  Don't edit the generated `index.html` pages directly; the next build overwrites them.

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
