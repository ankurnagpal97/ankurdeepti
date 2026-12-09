// ✏️ Every wedding detail lives here. Every invitation set reads from this file,
// so a change made once appears everywhere. The sets (which events each guest list sees) are at the bottom.
window.WEDDING = {
  groom: "Ankur",
  bride: "Deepti",
  invocation: "॥ श्री गणेशाय नमः ॥",
  blessingsOf: ["Late Shri Hukmatlal Nagpal", "Late Smt. Nirmala Devi Nagpal"],          // groom's grandparents
  blessingsOfGroomMaternal: [],                                                         // groom's mother's parents (removed 9 Dec; add names back here to show them)
  blessingsOfBride: ["Late Shri Jaswant Singh Arya", "Smt. Indira Arya"],                       // bride's grandparents
  groomParents: "Son of Shri Arjun Nagpal & Smt. Monica Nagpal",
  brideParents: "Daughter of Shri Dinesh Arya & Smt. Harsha Arya",
  invitation: "With the blessings of our families, we request the pleasure of your company as we celebrate the beginning of our forever.",
  tagline: "Two Hearts, One Beautiful Forever.",
  glimpse: "Some moments are too special to reveal at once…",
  dateLong: "Tuesday, 19 January 2027",
  dateShort: "19 · 01 · 2027",
  // the countdown runs to the pheras (IST, UTC+05:30)
  muhurat: "2027-01-19T14:50:00+05:30",
  muhuratLabel: "Pheras: 2:50 PM",
  countdownNote: "The wait is almost over. Our forever is about to begin.",

  // the main wedding venue (shown with the date at the top); each event below names its venue
  venue: {
    name: "Luxe Nimantrana",
    city: "Nagpur",
    address: "201, Small Scale Industrial Area, Bhandara Road, Opposite Radha Dharam Kata, Nagpur, Maharashtra - 440008, India",
    mapsQuery: "Luxe Nimantrana, Bhandara Road, Nagpur",
  },
  venues: {
    luxe: null,   // = venue above
    nakshatra: {
      name: "Nakshatra Celebration & Resorts",
      city: "Hinganghat",
      address: "HV89+RRF, Hinganghat, Ajanti, Maharashtra 442301",
      mapsQuery: "HV89+RRF, Hinganghat, Maharashtra 442301",
      mapsUrl: "https://maps.app.goo.gl/ZwQhWzYsKm1awwjV6",
    },
    kings: {
      name: "King's Cuisine Restaurant",
      city: "Vijayawada",
      address: "King's Cuisine Restaurant, Vijayawada, Andhra Pradesh",
      mapsQuery: "King's Cuisine Restaurant, Vijayawada",
      mapsUrl: "https://share.google/KWSCjJV195hHBdyA5",
    },
  },

  // media: a muted looping video (no audio track) or an image, from assets/media/
  // icon: used only if an event has no media
  // venue: "luxe" unless stated
  allEvents: [
    // ---- bride side only, at Nakshatra ----
    { id: "prewedding", name: "Pre-Wedding Reception",   day: "Sat, 16 Jan 2027", time: "7:30 PM onwards",  start: "2027-01-16T19:30:00+05:30", hours: 3.5, video: "prewedding", venue: "nakshatra",
      blurb: "An evening of smiles, music and blessings before the big days." },
    { id: "mehendi-bride", name: "Mehendi & Lade",       day: "Sun, 17 Jan 2027", time: "5:00 PM onwards",  start: "2027-01-17T17:00:00+05:30", hours: 3,   video: "mehendi",    venue: "nakshatra",
      blurb: "Henna, songs and the first colours of the celebration." },
    // ---- groom side 17th, at Luxe ----
    { id: "mehendi",   name: "Mehendi & Lade",            day: "Sun, 17 Jan 2027", time: "5:00 PM onwards",  start: "2027-01-17T17:00:00+05:30", hours: 3,   video: "mehendi-groom",
      blurb: "Henna, songs and the first colours of the celebration." },
    { id: "dj",        name: "DJ & Pajama Party",         day: "Sun, 17 Jan 2027", time: "9:00 PM onwards",  start: "2027-01-17T21:00:00+05:30", hours: 3,   video: "dj",
      blurb: "Comfy clothes, loud music and dancing till late." },
    { id: "janeu",     name: "Thread Ceremony",           sub: "Ankur's Janeu Ceremony", day: "Mon, 18 Jan 2027", time: "10:00 AM onwards", start: "2027-01-18T10:00:00+05:30", hours: 2, video: "janeu",
      blurb: "A sacred thread, ancient mantras and the blessings of elders." },
    { id: "carnival",  name: "Carnival Blast",            day: "Mon, 18 Jan 2027", time: "2:00 PM onwards",  start: "2027-01-18T14:00:00+05:30", hours: 4,   video: "carnival",
      blurb: "Games, stalls, cotton candy and a whole lot of fun." },
    { id: "engagement",name: "Tunes of Love",             sub: "Engagement Celebration", day: "Mon, 18 Jan 2027", time: "8:00 PM onwards", start: "2027-01-18T20:00:00+05:30", hours: 3, video: "ring",
      blurb: "Rings, promises and an evening of music." },
    { id: "baraat",    name: "Sehra Bandhan & Baraat",    day: "Tue, 19 Jan 2027", time: "11:00 AM",         start: "2027-01-19T11:00:00+05:30", hours: 3,   video: "baraat",
      blurb: "The sehra is tied and the baraat dances its way in." },
    { id: "pheras",    name: "Wedding Rituals & Pheras",  day: "Tue, 19 Jan 2027", time: "2:50 PM",          start: "2027-01-19T14:50:00+05:30", hours: 3,   video: "pheras", main: true,
      blurb: "Seven vows around the sacred fire." },
    { id: "reception", name: "Grand Reception",           day: "Tue, 19 Jan 2027", time: "8:30 PM onwards",  start: "2027-01-19T20:30:00+05:30", hours: 3.5, video: "reception",
      blurb: "An evening of love, laughter and beautiful memories." },
    // ---- after the wedding, in Vijayawada ----
    { id: "postwedding", name: "Post-Wedding Reception",  day: "Fri, 22 Jan 2027", time: "7:00 PM onwards",  start: "2027-01-22T19:00:00+05:30", hours: 3.5, video: "postwedding", venue: "kings",
      blurb: "Celebrating our new beginning with family and friends in Vijayawada." },
  ],

  // Which events each invitation set shows (and offers in its RSVP). The page says which set it is.
  // Optional per set: regards (closing sign-off), blessingsOrder (bride / groom / groomMaternal),
  // focus (an event id: the countdown and scratch card point at it instead of the pheras), note, scratchLabel, scratchHint.
  sets: {
    "groom":          { label: "Groom side · 17–19 Jan",   events: ["mehendi", "dj", "janeu", "carnival", "engagement", "baraat", "pheras", "reception"] },
    "groom-wedding":  { label: "Groom side · 18–19 Jan",   events: ["janeu", "carnival", "engagement", "baraat", "pheras", "reception"] },
    "groom-19":       { label: "Groom side · 19 Jan",      events: ["baraat", "pheras", "reception"] },
    "reception":      { label: "Reception · 19 Jan",        events: ["reception"], focus: "reception", scratchLabel: "Save the evening", scratchHint: "the date & time",
                        note: "An evening of love, laughter and beautiful memories." },
    "wedding-vijayawada": { label: "18–19 Jan + 22 Jan Vijayawada", events: ["janeu", "carnival", "engagement", "baraat", "pheras", "reception", "postwedding"] },
    "vijayawada":     { label: "22 Jan · Vijayawada",        events: ["postwedding"], note: "An evening to celebrate with you in Vijayawada." },
    "bride-wedding":  { label: "Bride side · 18–19 Jan",   regards: "Arya & Nagpal Family", blessingsOrder: ["bride", "groom", "groomMaternal"], events: ["carnival", "engagement", "baraat", "pheras", "reception"] },
    "bride":          { label: "Bride side · 16–19 Jan",   regards: "Arya & Nagpal Family", blessingsOrder: ["bride", "groom", "groomMaternal"], events: ["prewedding", "mehendi-bride", "carnival", "engagement", "baraat", "pheras", "reception"] },
  },

  reception: {
    eyebrow: "An Evening of Love & Celebration",
    title: "The Grand Reception",
    date: "Tuesday, 19 January 2027",
    time: "8:30 PM onwards",
    text: "We would be delighted to have you join us for an evening filled with love, laughter and beautiful memories.",
  },

  closing: {
    eyebrow: "With Love & Blessings",
    text: "Your presence will make our celebration even more special. We look forward to celebrating this beautiful beginning with you.",
    regards: "Nagpal, Arya & Jeswani Family",
  },

  // RSVP: paste the Google Apps Script web-app URL here (see rsvp-google-sheet/SETUP.md).
  // Until it's set, the form works in preview mode and nothing is saved.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzGh0JxhRbQ0y-eGENvGjv1cqJ9HFGnXradcCE9YHWCmoqMGojlerZZxQ4oWIfC2yI/exec",
  rsvpBy: "",   // e.g. "Kindly respond by 31 December 2026" (shown only when filled in)

  // Subtle extras: set any to false to switch it off on every page.
  extras: {
    guestGreeting: true,     // ankurdeepti.com/?to=Sharma%20Family  →  "Dear Sharma Family," on the seal + RSVP name pre-filled
    nameShimmer: true,       // a slow gold glint sweeps across the couple's names
    tapSparkles: true,       // tiny gold sparks wherever a guest taps
    rollingCountdown: true,  // countdown digits roll gently as they change
    heroParallax: true,      // Ganesha drifts slower than the page; names fade as you scroll
    progressThread: true,    // a hairline of gold at the top fills as you scroll
    musicBars: true,         // the music button shows dancing bars while playing
    scratchReveal: true,     // a gold foil card guests scratch to reveal the muhurat date & time
    eventViewer: true,       // tap an event video to open a full-screen viewer; swipe through all celebrations
    fireworks: true,         // fireworks when a guest RSVPs yes, and a gentle burst at the closing message
    handsVideo: true,        // bride's and groom's hands clasp under the names after the doors open
    deityArt: true,          // faint gold line art: Shiv–Parvati behind the families card, Ram–Sita behind the closing
  },
};

// ---- pick this page's set: its events, venues and the "N beautiful days" line ----
(function () {
  const W = window.WEDDING, set = W.sets[window.INVITE_SET] ? window.INVITE_SET : "groom";
  const S = W.sets[set];
  W.set = set; W.setLabel = S.label;
  if (S.regards) W.closing.regards = S.regards;
  const groups = { groom: W.blessingsOf, groomMaternal: W.blessingsOfGroomMaternal, bride: W.blessingsOfBride };
  W.blessingGroups = (S.blessingsOrder || ["groom", "groomMaternal", "bride"]).map(k => groups[k]).filter(g => g && g.length);
  W.venues.luxe = W.venue;
  const byId = Object.fromEntries(W.allEvents.map(e => [e.id, e]));
  W.events = W.sets[set].events.map(id => byId[id]).filter(Boolean)
    .map(e => Object.assign({}, e, { venue: e.venue || "luxe" }))
    .sort((a, b) => new Date(a.start) - new Date(b.start));
  const days = new Set(W.events.map(e => e.day)).size;
  W.celebrationsNote = `${["One", "Two", "Three", "Four", "Five"][days - 1] || days} beautiful ${days === 1 ? "day" : "days"}, countless memories.`;
  W.venueList = [...new Set(W.events.map(e => e.venue))].map(k => Object.assign({ key: k }, W.venues[k]));
  if (S.note) W.celebrationsNote = S.note;
  W.scratchLabel = S.scratchLabel || "Our muhurat"; W.scratchHint = S.scratchHint || "our wedding muhurat";
  if (S.focus && byId[S.focus]) {                       // e.g. reception-only: count down to the reception, not the pheras
    const fe = byId[S.focus];
    W.muhurat = fe.start; W.muhuratLabel = `${fe.name.replace(/^Grand /, "")}: ${fe.time}`;
  }
})();
