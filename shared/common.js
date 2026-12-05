// Shared behaviour for all five designs: media, icons, countdown, calendar, maps, share,
// scroll reveals, music and the RSVP form. Each design only styles the markup.
(function () {
  const W = window.WEDDING;
  const BASE = window.INVITE_BASE || "../";
  const media = n => `${BASE}assets/media/${n}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- icons (stroke icons, inherit currentColor) ----------
  const I = {
    mehendi: '<path d="M32 6c-9 9-14 18-14 27a14 14 0 0 0 28 0C46 24 41 15 32 6Z"/><path d="M32 18c-4 5-6 10-6 15a6 6 0 0 0 12 0c0-5-2-10-6-15Z"/><circle cx="32" cy="34" r="1.6"/><path d="M24 46c-3 4-3 8 0 11M40 46c3 4 3 8 0 11"/>',
    dj: '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="2"/><path d="M14 22a20 20 0 0 1 8-8M50 42a20 20 0 0 1-8 8"/><path d="M48 10v14l6-3"/>',
    baraat: '<path d="M14 26h36l-3 24a6 6 0 0 1-6 5H23a6 6 0 0 1-6-5Z"/><ellipse cx="32" cy="26" rx="18" ry="5"/><path d="M20 34l24 14M44 34 20 48"/><path d="M8 12l10 10M56 12 46 22"/><circle cx="7" cy="11" r="2.5"/><circle cx="57" cy="11" r="2.5"/>',
    calendar: '<rect x="10" y="14" width="44" height="40" rx="6"/><path d="M10 26h44M22 8v10M42 8v10"/><circle cx="32" cy="40" r="4"/>',
    pin: '<path d="M32 58s18-17 18-31a18 18 0 0 0-36 0c0 14 18 31 18 31Z"/><circle cx="32" cy="27" r="6"/>',
    clock: '<circle cx="32" cy="32" r="22"/><path d="M32 20v13l8 5"/>',
    share: '<circle cx="46" cy="16" r="6"/><circle cx="18" cy="32" r="6"/><circle cx="46" cy="48" r="6"/><path d="m23 29 18-10M23 35l18 10"/>',
    copy: '<rect x="20" y="20" width="32" height="34" rx="5"/><path d="M14 44V16a6 6 0 0 1 6-6h24"/>',
    music: '<path d="M24 46V14l26-6v32"/><circle cx="18" cy="46" r="6"/><circle cx="44" cy="40" r="6"/>',
    mute: '<path d="M24 46V14l26-6v32"/><circle cx="18" cy="46" r="6"/><circle cx="44" cy="40" r="6"/><path d="M8 8l48 48"/>',
    heart: '<path d="M32 54S8 40 8 23a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 17-24 31-24 31Z"/>',
    arrow: '<path d="M12 32h40M38 18l14 14-14 14"/>',
  };
  const icon = (name, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || I.heart}</svg>`;

  // muted, looping, inline video (the files have no audio track at all)
  function mediaHTML(ev, cls = "") {
    if (ev.video) return `<video class="${cls}" src="${media(ev.video + ".mp4")}" poster="${media(ev.video + ".jpg")}" muted loop playsinline preload="none" aria-label="${esc(ev.name)}"></video>`;
    if (ev.image) return `<img class="${cls}" src="${media(ev.image + ".jpg")}" alt="${esc(ev.name)}" loading="lazy">`;
    return "";
  }
  const video = (name, cls = "", attrs = "") =>
    `<video class="${cls}" src="${media(name + ".mp4")}" poster="${media(name + ".jpg")}" muted loop playsinline preload="metadata" ${attrs}></video>`;

  // ---------- dates, calendar, maps ----------
  const venueOf = ev => (W.venues && W.venues[ev && ev.venue]) || W.venue;
  const pad = n => String(n).padStart(2, "0");
  const utcStamp = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  function gcal(ev) {
    const s = new Date(ev.start), e = new Date(s.getTime() + (ev.hours || 3) * 3600e3);
    const p = new URLSearchParams({ action: "TEMPLATE", text: `${ev.name} · ${W.groom} & ${W.bride}`,
      dates: `${utcStamp(s)}/${utcStamp(e)}`, details: `${ev.blurb || ""}\n${W.groom} & ${W.bride}'s wedding celebrations`,
      location: `${venueOf(ev).name}, ${venueOf(ev).address}` });
    return `https://calendar.google.com/calendar/render?${p}`;
  }
  const mainEvent = () => W.events.find(e => e.main) || W.events[W.events.length - 1];
  function downloadICS() {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ankur & Deepti//Wedding//EN", "CALSCALE:GREGORIAN"];
    W.events.forEach(ev => {
      const s = new Date(ev.start), e = new Date(s.getTime() + (ev.hours || 3) * 3600e3);
      lines.push("BEGIN:VEVENT", `UID:${ev.id}-2027@ankur-deepti`, `DTSTAMP:${utcStamp(new Date())}`, `DTSTART:${utcStamp(s)}`,
        `DTEND:${utcStamp(e)}`, `SUMMARY:${ev.name} · ${W.groom} & ${W.bride}`, `LOCATION:${venueOf(ev).name.replace(/,/g, "\\,")}\\, ${venueOf(ev).city}`,
        `DESCRIPTION:${(ev.blurb || "").replace(/,/g, "\\,")}`, "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = "Ankur-Deepti-Wedding.ics";
    a.click();
  }
  const mapsUrl = (v = W.venue) => v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapsQuery)}`;
  const mapEmbed = (v = W.venue) => `https://www.google.com/maps?q=${encodeURIComponent(v.mapsQuery)}&output=embed`;

  // ---------- countdown ----------
  function countdown(render) {
    const target = new Date(W.muhurat).getTime();
    const tick = () => {
      let d = Math.max(0, target - Date.now());
      const days = Math.floor(d / 864e5); d -= days * 864e5;
      const hours = Math.floor(d / 36e5); d -= hours * 36e5;
      const minutes = Math.floor(d / 6e4); d -= minutes * 6e4;
      render({ days, hours, minutes, seconds: Math.floor(d / 1e3), done: target <= Date.now() });
    };
    tick();
    return setInterval(tick, 1000);
  }

  // ---------- small actions ----------
  function toast(msg) {
    let t = document.querySelector(".inv-toast");
    if (!t) { t = document.createElement("div"); t.className = "inv-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }
  async function copyAddress(v = W.venue) {
    const text = `${v.name}, ${v.address}`;
    try { await navigator.clipboard.writeText(text); toast("Address copied"); }
    catch (e) { prompt("Copy the address:", text); }
  }
  async function share() {
    const data = { title: `${W.groom} & ${W.bride} · Wedding Invitation`,
      text: `You're invited to ${W.groom} & ${W.bride}'s wedding · ${W.dateLong} · ${W.venue.name}, ${W.venue.city}`, url: location.href };
    if (navigator.share) { try { await navigator.share(data); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(`${data.text}\n${data.url}`); toast("Invitation link copied"); }
    catch (e) { prompt("Copy the link:", data.url); }
  }

  // ---------- scroll reveal & video play-on-view ----------
  function observe(root = document) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    root.querySelectorAll("[data-reveal]").forEach(el => reduce ? el.classList.add("in") : io.observe(el));
    const vo = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.25 });
    root.querySelectorAll("video").forEach(v => { v.muted = true; if (!v.hasAttribute("data-manual")) vo.observe(v); });
  }

  // ---------- music (hidden until assets/music.mp3 exists) ----------
  async function music(button) {
    if (!button) return;
    const src = `${BASE}assets/music.mp3`;
    try { const r = await fetch(src, { method: "HEAD" }); if (!r.ok) return; } catch (e) { return; }
    const audio = new Audio(src); audio.loop = true; audio.volume = 0;
    let on = false;
    const fade = to => { const from = audio.volume, t0 = performance.now();
      (function step(t) { const k = Math.min(1, (t - t0) / 1200); audio.volume = from + (to - from) * k;
        if (k < 1) requestAnimationFrame(step); else if (to === 0) audio.pause(); })(t0); };
    const set = v => { on = v; button.classList.toggle("on", on); button.setAttribute("aria-pressed", on);
      button.innerHTML = icon(on ? "music" : "mute"); if (on) audio.play().then(() => fade(0.6)).catch(() => {}); else fade(0); };
    button.hidden = false; button.innerHTML = icon("mute");
    button.addEventListener("click", () => set(!on));
    INV.startMusic = () => { if (!on) set(true); };   // designs call this from their "open" gesture
  }

  // ---------- RSVP ----------
  function rsvpForm(container, opts = {}) {
    const evs = W.events.map(ev => `<label class="rsvp-check"><input type="checkbox" name="events" value="${esc(ev.name)}" checked>
      <span class="rsvp-box" aria-hidden="true"></span><span class="rsvp-ev"><b>${esc(ev.name)}</b><small>${esc(ev.day)} · ${esc(ev.time)}</small></span></label>`).join("");
    container.innerHTML = `
      <form class="rsvp-form" novalidate>
        <div class="rsvp-row">
          <label class="rsvp-field"><span>Your name</span><input name="name" autocomplete="name" required placeholder="Full name"></label>
          <label class="rsvp-field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required placeholder="+91 …" inputmode="tel"></label>
        </div>
        <fieldset class="rsvp-attend"><legend>Will you join us?</legend>
          <label class="rsvp-pill"><input type="radio" name="attending" value="Joyfully accepts" checked><span>Joyfully accept</span></label>
          <label class="rsvp-pill"><input type="radio" name="attending" value="Regretfully declines"><span>Regretfully decline</span></label>
        </fieldset>
        <div class="rsvp-yes">
          <label class="rsvp-field rsvp-guests"><span>Number of guests (including you)</span>
            <div class="rsvp-stepper"><button type="button" data-step="-1" aria-label="Fewer guests">−</button>
            <input name="guests" type="number" min="1" max="20" value="1" inputmode="numeric"><button type="button" data-step="1" aria-label="More guests">+</button></div></label>
          <fieldset class="rsvp-events"><legend>Which celebrations will you attend?</legend><div class="rsvp-grid">${evs}</div></fieldset>
        </div>
        <label class="rsvp-field"><span>A note for the couple <i>(optional)</i></span><textarea name="message" rows="3" placeholder="Your wishes…"></textarea></label>
        ${W.rsvpBy ? `<p class="rsvp-by">${esc(W.rsvpBy)}</p>` : ""}
        <button class="rsvp-submit" type="submit">${opts.submitLabel || "Send RSVP"}</button>
        <p class="rsvp-status" role="status" aria-live="polite"></p>
      </form>`;
    const f = container.querySelector("form"), status = f.querySelector(".rsvp-status"), yes = f.querySelector(".rsvp-yes");
    f.querySelectorAll("[name=attending]").forEach(r => r.addEventListener("change", () => yes.classList.toggle("off", f.attending.value !== "Joyfully accepts")));
    f.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => {
      f.guests.value = Math.min(20, Math.max(1, (+f.guests.value || 1) + +b.dataset.step)); }));
    f.addEventListener("submit", async e => {
      e.preventDefault();
      status.className = "rsvp-status";
      if (!f.name.value.trim() || f.phone.value.replace(/\D/g, "").length < 8) {
        status.textContent = "Please add your name and a phone number we can reach you on."; status.classList.add("err"); return;
      }
      const accepting = f.attending.value === "Joyfully accepts";
      const picked = [...f.querySelectorAll("[name=events]:checked")].map(x => x.value);
      if (accepting && !picked.length) { status.textContent = "Please pick at least one celebration."; status.classList.add("err"); return; }
      const payload = { name: f.name.value.trim(), phone: f.phone.value.trim(), attending: f.attending.value,
        guests: accepting ? f.guests.value : "0", events: accepting ? picked.join(", ") : "", message: f.message.value.trim(),
        design: opts.design || document.body.dataset.design || "" };
      const btn = f.querySelector(".rsvp-submit"); btn.disabled = true; status.textContent = "Sending your RSVP… this can take a few seconds.";
      try {
        if (W.rsvpEndpoint) {
          // Google's reply is readable, so only say "thank you" once the sheet confirms the row was saved.
          const send = async () => {
            const res = await fetch(W.rsvpEndpoint, { method: "POST", body: new URLSearchParams(payload) });
            const j = await res.json().catch(() => ({}));
            if (!res.ok || !j.ok) throw new Error("not saved");
          };
          try { await send(); } catch (e1) { await new Promise(r => setTimeout(r, 1500)); await send(); }   // one automatic retry
        } else {
          console.info("RSVP preview mode (no rsvpEndpoint set in shared/data.js):", payload);
          await new Promise(r => setTimeout(r, 600));
        }
        f.classList.add("sent");
        status.innerHTML = accepting
          ? `Thank you, ${esc(payload.name.split(" ")[0])}! We can't wait to celebrate with you.`
          : `Thank you for letting us know, ${esc(payload.name.split(" ")[0])}. You'll be missed.`;
        if (!W.rsvpEndpoint) status.innerHTML += `<br><small>(Preview mode: not saved yet.)</small>`;
        status.classList.add("ok");
        opts.onSent && opts.onSent(payload);
      } catch (err) {
        status.textContent = "Sorry, we couldn't save your RSVP just now. Your answers are still here, so please tap the button to try again."; status.classList.add("err");
      } finally { btn.disabled = false; }
    });
  }

  window.INV = { W, esc, icon, mediaHTML, video, media, gcal, venueOf, mainEvent, downloadICS, mapsUrl, mapEmbed,
    countdown, toast, copyAddress, share, observe, music, rsvpForm, startMusic: () => {} };
})();
