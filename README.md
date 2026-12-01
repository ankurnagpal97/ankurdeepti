# Ankur & Deepti · Wedding Invitation

Five complete invitation designs sharing one set of details and one RSVP sheet.

| Path | Design |
|---|---|
| `/` | Chooser: compare all five |
| `/1/` | Royal Darbar: ivory and gold, palace doors open on the Ganesha gate |
| `/2/` | Midnight Mehfil: starlit night, lanterns, film-strip events |
| `/3/` | The Editorial: wedding-issue magazine |
| `/4/` | Marigold Mela: Indian pop art, carnival tickets, confetti |
| `/5/` | Garden of Vows: watercolor florals, envelope, vine of events |
| `/6/` | **Midnight Garden**: Royal Darbar doors + Ganesha gate, Midnight Mehfil colours, Garden of Vows layout |

## Edit details
Everything (names, families, events, times, venue, closing) is in **`shared/data.js`**. Change it once and all five designs update.

## RSVP → Google Sheet
Follow **`rsvp-google-sheet/SETUP.md`** (about 5 minutes), then paste the web-app URL into `rsvpEndpoint` in `shared/data.js`.
Until then the form runs in preview mode and nothing is saved.

## Music
Add your track as **`assets/music.mp3`**. A music button appears automatically in every design, and the music starts on the guest's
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
