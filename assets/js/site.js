/* Fade U — shared header, footer, nav and booking popup.
   Shop details come from config.js. */
(function () {
  const { shop, barbers } = window.FADEU;
  const page = document.body.dataset.page; // home | about | gallery | reviews | barber

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tel = "tel:" + shop.phone;
  const igUrl = "https://instagram.com/" + shop.instagram;
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(shop.address + " " + shop.city);
  const hoursLine = shop.hours.map((h) => h[0].replace(/\s/g, "") + " " + h[1].replace(/\s/g, "")).join(" · ");

  /* ---------- Helpers other pages use ---------- */
  window.FADEU.util = {
    esc, tel, mapsUrl,
    // "Jesse (JayArUhCutz)" as plain text, or the name alone if no alias.
    fullName(b) { return b.alias ? `${b.name} (${b.alias})` : b.name; },
    // Same, for big headings: alias set smaller so the name leads.
    nameHTML(b) { return esc(b.name) + (b.alias ? ` <span class="alias">(${esc(b.alias)})</span>` : ""); },
    photoHTML(b, cls) {
      if (!b.photo) return `<div class="${cls} ph">[BARBER PHOTO]</div>`;
      return `<div class="${cls}" style="background:${b.photoBg || "#E4E0D5"}"><img src="${esc(b.photo)}" alt="${esc(window.FADEU.util.fullName(b))}" loading="lazy" style="object-fit:${b.photoFit || "cover"};object-position:${b.photoPos || "50% 50%"}"></div>`;
    },
    // A review card. showBarber adds "about Jesse" under the name.
    reviewHTML(r, showBarber) {
      const b = r.barber && barbers.find((x) => x.id === r.barber);
      return `<figure class="review">
        <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption class="who">${esc(r.name)}${showBarber && b ? ` <span class="about">on <a href="profile.html?id=${esc(b.id)}">${esc(b.first)}</a></span>` : ""}</figcaption>
      </figure>`;
    },
    // A cut photo tile; tapping it opens the full photo.
    cutHTML(c, caption) {
      return `<button type="button" class="tile tile-tall card zoom" data-zoom="${esc(c.src)}" data-alt="${esc(c.alt || "")}" aria-label="View larger: ${esc(c.alt || "haircut")}">
        <img src="${esc(c.src)}" alt="${esc(c.alt || "")}" loading="lazy" style="object-position:${esc(c.pos || "50% 50%")}">
        ${caption ? `<span class="tile-cap">${esc(caption)}</span>` : ""}
      </button>`;
    },
    // Book button for a barber: their own booking link, or the popup preset to them.
    bookButton(b, cls) {
      const label = "Book with " + esc(b.first);
      if (b.bookingUrl) return `<a class="btn ${cls}" href="${esc(b.bookingUrl)}" target="_blank" rel="noopener">${label}</a>`;
      return `<button class="btn ${cls}" type="button" data-book="${esc(b.id)}">${label}</button>`;
    }
  };

  /* ---------- Events ----------
     Event times are shop time (Eastern). An event counts as past once its
     end time (or, with no end time, the end of its day) has gone by. */
  const SHOP_TZ = "America/New_York";
  // Milliseconds since 1970 for a shop-time date + "HH:MM".
  function shopTime(date, time) {
    const [y, mo, d] = date.split("-").map(Number);
    const [h, mi] = (time || "00:00").split(":").map(Number);
    const wall = Date.UTC(y, mo - 1, d, h, mi);
    const offset = (t) => {
      const p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: SHOP_TZ, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
        .formatToParts(new Date(t)).forEach((x) => { p[x.type] = x.value; });
      return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour % 24, +p.minute) - t;
    };
    let t = wall - offset(wall);
    t = wall - offset(t);
    return t;
  }
  const evStart = (ev) => shopTime(ev.date, ev.start || "00:00");
  // No end time: calendars get 2 hours; the event stays "upcoming" until the day is over.
  const evCalEnd = (ev) => ev.end ? shopTime(ev.date, ev.end) : evStart(ev) + (ev.start ? 2 : 24) * 3600e3;
  const evOver = (ev) => ev.end ? shopTime(ev.date, ev.end) : shopTime(ev.date, "23:59") + 60e3;
  const clock = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  const evDateObj = (ev) => { const [y, m, d] = ev.date.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
  const evDay = (ev, opts) => evDateObj(ev).toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, opts));
  const evTimeText = (ev) => !ev.start ? "" : ev.end ? `${clock(ev.start)} – ${clock(ev.end)}` : `Starts ${clock(ev.start)}`;
  const evPlace = (ev) => ev.place || ev.address ? { name: ev.place || "", addr: ev.address || "" } : { name: shop.name, addr: shop.address + ", " + shop.city };
  const evMapUrl = (ev) => { const p = evPlace(ev); return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([p.name, p.addr].filter(Boolean).join(", ")); };
  const allEvents = () => (window.FADEU.events || []).filter((e) => e && e.date && /^\d{4}-\d\d-\d\d$/.test(e.date));
  const upcomingEvents = () => allEvents().filter((e) => evOver(e) > Date.now()).sort((a, b) => evStart(a) - evStart(b));
  const pastEvents = () => allEvents().filter((e) => evOver(e) <= Date.now()).sort((a, b) => evStart(b) - evStart(a));

  const calStamp = (t) => new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  function evDetails(ev) {
    const lines = [ev.blurb || ""];
    if (ev.signupUrl) lines.push("Sign up: " + ev.signupUrl);
    lines.push("More: https://fadeubarbershop.com/events.html#" + ev.id);
    return lines.filter(Boolean).join("\n\n");
  }
  function evLocationText(ev) { const p = evPlace(ev); return [p.name, p.addr].filter(Boolean).join(", "); }
  function googleCalUrl(ev) {
    const q = new URLSearchParams({ action: "TEMPLATE", text: ev.title, dates: calStamp(evStart(ev)) + "/" + calStamp(evCalEnd(ev)), details: evDetails(ev), location: evLocationText(ev) });
    return "https://calendar.google.com/calendar/render?" + q.toString();
  }
  function icsText(ev) {
    const e = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fade U Barbershop//Events//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT", "UID:" + ev.id + "@fadeubarbershop.com", "DTSTAMP:" + calStamp(Date.now()),
      "DTSTART:" + calStamp(evStart(ev)), "DTEND:" + calStamp(evCalEnd(ev)),
      "SUMMARY:" + e(ev.title), "DESCRIPTION:" + e(evDetails(ev)), "LOCATION:" + e(evLocationText(ev)),
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }

  // One event card for the Events page.
  function eventCardHTML(ev, past) {
    const p = evPlace(ev);
    const time = evTimeText(ev);
    const media = ev.flyer
      ? `<button type="button" class="ev-flyer zoom" data-zoom="${esc(ev.flyer)}" data-alt="${esc(ev.flyerAlt || ev.title + " flyer")}" aria-label="View flyer larger: ${esc(ev.title)}"><img src="${esc(ev.flyer)}" alt="${esc(ev.flyerAlt || ev.title + " flyer")}" loading="lazy"><span class="tile-cap">Tap to enlarge</span></button>`
      : (ev.photos && ev.photos.length ? `<div class="ev-photos">${ev.photos.map((src) => `<button type="button" class="tile tile-wide zoom" data-zoom="${esc(src)}" data-alt="${esc(ev.title)}" aria-label="View photo larger: ${esc(ev.title)}"><img src="${esc(src)}" alt="${esc(ev.title)}" loading="lazy"></button>`).join("")}</div>` : "");
    const partners = (ev.partners || []).filter((x) => x && x.name).map((x) =>
      `<li><span>${esc(x.label || "With")}</span> ${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>` : `<strong>${esc(x.name)}</strong>`}</li>`).join("");
    const actions = past ? "" : `
      <div class="ev-actions">
        ${ev.signupUrl ? `<a class="btn btn-red" href="${esc(ev.signupUrl)}" target="_blank" rel="noopener">${esc(ev.signupLabel || "Sign up")}</a>` : ""}
        <details class="ev-cal">
          <summary class="btn btn-navy">Add to calendar</summary>
          <div class="ev-cal-menu">
            <a class="btn btn-ghost" href="${esc(googleCalUrl(ev))}" target="_blank" rel="noopener">Google Calendar</a>
            <button type="button" class="btn btn-ghost" data-ics="${esc(ev.id)}">iPhone / Outlook (.ics)</button>
          </div>
        </details>
        ${ev.moreUrl ? `<a class="btn btn-ghost" href="${esc(ev.moreUrl)}" target="_blank" rel="noopener">More info</a>` : ""}
      </div>
      ${!ev.signupUrl && ev.signupNote ? `<p class="ev-note">${esc(ev.signupNote)}</p>` : ""}`;
    return `<article class="ev-card${past ? " ev-past" : ""}${media ? "" : " ev-nomedia"}" id="${esc(ev.id)}">
      ${media}
      <div class="ev-body">
        <div class="ev-top">
          <div class="ev-badge" aria-hidden="true"><span class="m">${esc(evDay(ev, { month: "short" }))}</span><span class="d">${esc(evDay(ev, { day: "numeric" }))}</span><span class="w">${esc(evDay(ev, { weekday: "short" }))}</span></div>
          <div>
            <div class="ev-tags">${(ev.tags || []).map((t) => `<span class="ev-tag ev-tag-${esc(String(t).toLowerCase().replace(/[^a-z]/g, ""))}">${esc(t)}</span>`).join("")}</div>
            <h2 class="hd ev-title">${esc(ev.title)}</h2>
          </div>
        </div>
        <ul class="ev-facts">
          <li><span class="ic" aria-hidden="true">📅</span>${esc(evDay(ev, { weekday: "long", month: "long", day: "numeric", year: "numeric" }))}</li>
          ${time ? `<li><span class="ic" aria-hidden="true">🕐</span>${esc(time)}</li>` : ""}
          <li><span class="ic" aria-hidden="true">📍</span><a href="${esc(evMapUrl(ev))}" target="_blank" rel="noopener">${esc([p.name, p.addr].filter(Boolean).join(", "))}</a></li>
        </ul>
        ${ev.blurb ? `<p class="ev-blurb">${esc(ev.blurb)}</p>` : ""}
        ${partners ? `<ul class="ev-partners">${partners}</ul>` : ""}
        ${actions}
      </div>
    </article>`;
  }

  // Small "Upcoming event" banner for the top of the home page.
  function nextEventHTML() {
    const ev = upcomingEvents()[0];
    if (!ev) return "";
    const img = ev.thumb || ev.flyer;
    const time = ev.start ? " · " + clock(ev.start) : "";
    return `<a class="next-event" href="events.html#${esc(ev.id)}">
      ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}
      <span class="ne-text">
        <span class="ne-eyebrow">Upcoming event</span>
        <span class="ne-title">${esc(ev.title)}</span>
        <span class="ne-when">${esc(evDay(ev, { weekday: "short", month: "short", day: "numeric" }))}${esc(time)}${evPlace(ev).name ? " · " + esc(evPlace(ev).name) : ""}</span>
        <span class="ne-cta">See details →</span>
      </span>
    </a>`;
  }

  // ".ics" calendar file download (iPhone, Outlook, Apple Calendar).
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ics]");
    if (!b) return;
    const ev = allEvents().find((x) => x.id === b.dataset.ics);
    if (!ev) return;
    const url = URL.createObjectURL(new Blob([icsText(ev)], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = ev.id + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  });

  Object.assign(window.FADEU.util, { upcomingEvents, pastEvents, eventCardHTML, nextEventHTML });

  /* ---------- Header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    if (page === "barber") {
      header.innerHTML = `
        <div class="slim">
          <a class="btn btn-white" href="index.html">← All barbers</a>
          <a href="index.html" aria-label="Fade U home"><img src="assets/img/logo-bright.png" alt="Fade U Barbershop"></a>
        </div>
        <div class="pole" aria-hidden="true"></div>`;
    } else {
      const tabs = [["home", "index.html", "Home"], ["about", "about.html", "About"], ["gallery", "gallery.html", "Gallery"], ["events", "events.html", "Events"], ["reviews", "reviews.html", "Reviews & Location"]];
      header.innerHTML = `
        <div class="hero">
          ${heroVideoHTML()}
          <a href="index.html" aria-label="Fade U home"><img class="hero-logo" src="assets/img/logo-bright.png" alt="Fade U Barbershop"></a>
          <p class="hero-tag">${esc(shop.tagline)}</p>
          <div class="btn-row">
            ${nextAvailableButton("btn-red")}
            <a class="btn btn-white" href="${tel}">Call ${esc(shop.phoneDisplay)}</a>
          </div>
          <div class="hero-info">
            ${shop.googleRating ? `<a class="hero-rating" href="reviews.html"><span aria-hidden="true">★</span> ${esc(shop.googleRating)} on Google · ${esc(shop.googleReviewCount)} reviews</a><br>` : ""}
            <a href="${mapsUrl}" target="_blank" rel="noopener">${esc(shop.address)}, ${esc(shop.city)}</a><br>${esc(hoursLine)}
          </div>
          ${page === "home" ? nextEventHTML() : ""}
        </div>
        <div class="pole" aria-hidden="true"></div>
        <nav class="tabs" aria-label="Main">
          ${tabs.map(([id, href, label]) => `<a class="btn tab" href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>`;
      startHeroVideo();
    }
  }

  // Looping shop video behind the header. Skipped for people who ask for
  // reduced motion or data saving; they keep the still shop photo.
  function heroVideoHTML() {
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) return "";
    return `<video class="hero-video" src="assets/video/hero.mp4" autoplay muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>`;
  }
  function startHeroVideo() {
    const v = document.querySelector(".hero-video");
    if (!v) return;
    v.muted = true;
    v.addEventListener("playing", () => v.classList.add("on"), { once: true });
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }

  function nextAvailableButton(cls) {
    if (shop.shopBookingUrl) return `<a class="btn ${cls}" href="${esc(shop.shopBookingUrl)}" target="_blank" rel="noopener">Book next available barber</a>`;
    return `<button class="btn ${cls}" type="button" data-book="any">Book next available barber</button>`;
  }
  window.FADEU.util.nextAvailableButton = nextAvailableButton;

  /* ---------- Footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <nav aria-label="Footer">
        <a href="index.html">Barbers</a><a href="about.html">About</a><a href="gallery.html">Gallery</a><a href="events.html">Events</a><a href="reviews.html">Reviews &amp; Location</a>
      </nav>
      <a href="${mapsUrl}" target="_blank" rel="noopener">${esc(shop.address)} · ${esc(shop.city)}</a> ·
      <a href="${tel}">${esc(shop.phoneDisplay)}</a> ·
      <a href="${igUrl}" target="_blank" rel="noopener">@${esc(shop.instagram)}</a><br>
      ${esc(hoursLine)}<br>© ${new Date().getFullYear()} ${esc(shop.name)}`;
  }

  /* ---------- Photo viewer ---------- */
  const viewer = document.createElement("div");
  viewer.className = "modal viewer";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Photo");
  viewer.innerHTML = `<img alt=""><button class="btn btn-white viewer-close" type="button" data-close-viewer aria-label="Close photo">✕</button>`;
  document.body.appendChild(viewer);
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (z) {
      const img = viewer.querySelector("img");
      img.src = z.dataset.zoom; img.alt = z.dataset.alt || "";
      viewer.classList.add("open"); viewer.querySelector("button").focus();
      return;
    }
    if (viewer.classList.contains("open") && (e.target === viewer || e.target.closest("[data-close-viewer]") || e.target.tagName === "IMG")) {
      viewer.classList.remove("open");
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") viewer.classList.remove("open"); });

  /* ---------- Booking popup ----------
     "Book next available" (and any barber without their own booking link)
     opens this form. Clients pick a day and a 30-minute slot inside shop
     hours. Sending opens a text message to the shop's cell phone with the
     request filled in; whoever has the shop phone texts back to confirm. */
  const pad = (n) => String(n).padStart(2, "0");
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmtTime = (min) => {
    const h = Math.floor(min / 60), m = min % 60;
    return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
  };
  const fmtDay = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  // Slots for a date: every slotMinutes from opening, last one a slot before closing.
  // For today, only slots at least 30 minutes from now.
  function slotsFor(date) {
    const hrs = shop.openHours[date.getDay()];
    if (!hrs) return [];
    const step = shop.slotMinutes || 30;
    const open = toMin(hrs[0]), close = toMin(hrs[1]);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
    const out = [];
    for (let t = open; t + step <= close; t += step) if (t >= earliest) out.push(t);
    return out;
  }
  function bookableDays() {
    const days = [];
    const start = new Date(); start.setHours(0, 0, 0, 0);
    for (let i = 0; i < (shop.bookDaysAhead || 14); i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      if (slotsFor(d).length) days.push(d);
    }
    return days;
  }

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "book-title");
  modal.innerHTML = `
    <form class="modal-box" id="book-form" novalidate>
      <h3 class="hd" id="book-title">Next up gets you</h3>
      <p id="book-intro">Pick a time and we'll text the shop. The first barber open claims your spot and texts you back to confirm.</p>
      <div class="field-row">
        <label class="field">First name<input name="first" required autocomplete="given-name"></label>
        <label class="field">Last name<input name="last" required autocomplete="family-name"></label>
      </div>
      <label class="field">Phone<input name="phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="(386) 555-0123"></label>
      <label class="field">Email<input name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label>
      <div class="field" id="cal-label">Day</div>
      <input type="hidden" name="day">
      <div class="cal" id="book-cal" role="group" aria-labelledby="cal-label"></div>
      <p class="cal-picked" id="cal-picked" aria-live="polite"></p>
      <label class="field">Time<select name="time" required></select></label>
      <p class="form-error" id="book-error" role="alert" hidden></p>
      <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
      <div class="btn-row" style="margin-top:8px">
        <button class="btn btn-red" type="submit" id="book-send">Send request</button>
        <button class="btn btn-cream" type="button" data-close>Cancel</button>
      </div>
      <p class="fine" id="book-fine"></p>
      <p class="fine" id="book-alt" hidden><button type="button" class="linkish" id="book-alt-btn"></button></p>
      <p style="margin:10px 0 0;font-size:13px">Rather talk? <a href="${tel}" style="text-decoration:underline">Call ${esc(shop.phoneDisplay)}</a></p>
    </form>
    <div class="modal-box" id="book-sent" hidden>
      <h3 class="hd">Request sent ✓</h3>
      <p id="book-sent-msg"></p>
      <pre class="req-text" id="book-sent-text"></pre>
      <p class="fine" style="margin:12px 0 0">Need to change something? <a href="${tel}" style="text-decoration:underline">Call ${esc(shop.phoneDisplay)}</a></p>
      <button class="btn btn-cream" type="button" data-close style="margin-top:12px">Done</button>
    </div>
    <div class="modal-box" id="book-done" hidden>
      <h3 class="hd">Finish on your phone</h3>
      <p>Scan this with your phone's camera. It opens a text to the shop with your request already filled in. Just hit send.</p>
      <div class="qr" id="book-qr" aria-label="QR code that opens a text to the shop"></div>
      <p class="fine" style="margin:0 0 6px">Or text this to <a href="${tel}" style="font-weight:600;text-decoration:underline">${esc(shop.phoneDisplay)}</a>:</p>
      <pre class="req-text" id="book-text"></pre>
      <div class="btn-row" style="margin-top:14px">
        <button class="btn btn-navy" type="button" id="book-copy">Copy request</button>
        <a class="btn btn-ghost" id="book-sms" href="#">Open Messages</a>
      </div>
      <button class="btn btn-cream" type="button" data-close style="margin-top:12px">Done</button>
    </div>`;
  document.body.appendChild(modal);
  const form = modal.querySelector("form");
  const errEl = modal.querySelector("#book-error");
  const done = modal.querySelector("#book-done");
  const sent = modal.querySelector("#book-sent");
  const sendBtn = modal.querySelector("#book-send");
  const canEmail = !!shop.emailFormKey;

  // Phones and tablets text straight away; computers get the QR screen.
  const isPhone = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)); // iPadOS reports as Mac

  // Load the QR library only when a computer user needs it.
  let qrLoading = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    if (!qrLoading) qrLoading = new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "assets/js/vendor/qrcode.js"; sc.onload = res; sc.onerror = rej;
      document.head.appendChild(sc);
    });
    return qrLoading;
  }

  function showFinishOnPhone(smsUrl, body, note) {
    form.hidden = true;
    sent.hidden = true;
    done.querySelector("p").textContent = (note ? note + " " : "") +
      "Scan this with your phone's camera. It opens a text to the shop with your request already filled in. Just hit send.";
    done.hidden = false;
    done.querySelector("#book-text").textContent = body;
    done.querySelector("#book-sms").href = smsUrl;
    const box = done.querySelector("#book-qr");
    box.innerHTML = "";
    loadQR().then(() => {
      window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs["UTF-8"];
      const q = window.qrcode(0, "M"); q.addData(smsUrl); q.make();
      box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    }).catch(() => { box.textContent = "Couldn't load the QR code. Use Copy request instead."; });
    done.querySelector("#book-copy").focus();
  }

  modal.addEventListener("click", (e) => {
    const c = e.target.closest("#book-copy");
    if (!c) return;
    const text = done.querySelector("#book-text").textContent;
    const ok = () => { c.textContent = "Copied ✓"; setTimeout(() => (c.textContent = "Copy request"), 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, () => selectText());
    else selectText();
    function selectText() {
      const r = document.createRange(); r.selectNodeContents(done.querySelector("#book-text"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      c.textContent = "Press Ctrl+C / ⌘C";
    }
  });
  let lastFocus = null;
  let preferred = null; // barber the client came from, if any

  /* Month calendar: bookable days are buttons, everything else is greyed out. */
  const cal = modal.querySelector("#book-cal");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  let bookable = new Set();
  let viewMonth = null; // first day of the month on screen

  function fillDays() {
    const days = bookableDays();
    bookable = new Set(days.map(iso));
    form.day.value = days.length ? iso(days[0]) : "";
    const first = days[0] || new Date();
    viewMonth = new Date(first.getFullYear(), first.getMonth(), 1);
    renderCal();
    fillTimes();
  }
  function renderCal() {
    const y = viewMonth.getFullYear(), m = viewMonth.getMonth();
    const keys = [...bookable].sort();
    const minMonth = keys.length ? keys[0].slice(0, 7) : "";
    const maxMonth = keys.length ? keys[keys.length - 1].slice(0, 7) : "";
    const thisMonth = `${y}-${pad(m + 1)}`;
    const todayKey = iso(new Date());
    const lead = new Date(y, m, 1).getDay();
    const count = new Date(y, m + 1, 0).getDate();
    let cells = "";
    for (let i = 0; i < lead; i++) cells += `<span></span>`;
    for (let d = 1; d <= count; d++) {
      const key = `${thisMonth}-${pad(d)}`;
      const label = new Date(y, m, d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
      const cls = (key === todayKey ? " today" : "");
      cells += bookable.has(key)
        ? `<button type="button" class="cal-day${cls}" data-day="${key}" aria-pressed="${key === form.day.value}" aria-label="${label}">${d}</button>`
        : `<span class="cal-day off${cls}" aria-hidden="true">${d}</span>`;
    }
    cal.innerHTML = `
      <div class="cal-head">
        <button type="button" class="cal-nav" data-cal="-1" aria-label="Previous month" ${thisMonth <= minMonth ? "disabled" : ""}>‹</button>
        <strong>${viewMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</strong>
        <button type="button" class="cal-nav" data-cal="1" aria-label="Next month" ${thisMonth >= maxMonth ? "disabled" : ""}>›</button>
      </div>
      <div class="cal-grid">
        ${["S", "M", "T", "W", "T", "F", "S"].map((w) => `<span class="cal-wd" aria-hidden="true">${w}</span>`).join("")}
        ${cells}
      </div>`;
    const picked = modal.querySelector("#cal-picked");
    picked.textContent = form.day.value ? fmtDay(selectedDate()) + (form.day.value === todayKey ? " (today)" : "") : `No open days in the next ${shop.bookDaysAhead || 14} days. Please call the shop.`;
  }
  cal.addEventListener("click", (e) => {
    const day = e.target.closest("[data-day]");
    if (day) {
      form.day.value = day.dataset.day;
      renderCal(); fillTimes();
      cal.querySelector(`[data-day="${day.dataset.day}"]`).focus();
      return;
    }
    const nav = e.target.closest("[data-cal]");
    if (nav && !nav.disabled) {
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + Number(nav.dataset.cal), 1);
      renderCal();
      const again = cal.querySelector(`[data-cal="${nav.dataset.cal}"]`);
      (again && !again.disabled ? again : cal.querySelector(".cal-nav:not([disabled])"))?.focus();
    }
  });
  function selectedDate() {
    const [y, m, d] = form.day.value.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function fillTimes() {
    if (!form.day.value) { form.time.innerHTML = ""; return; }
    form.time.innerHTML = slotsFor(selectedDate()).map((t) => `<option value="${t}">${fmtTime(t)}</option>`).join("");
  }

  function openModal(barberId) {
    lastFocus = document.activeElement;
    preferred = barbers.find((x) => x.id === barberId) || null;
    modal.querySelector("#book-title").textContent = preferred ? "Book with " + preferred.first : "Next up gets you";
    modal.querySelector("#book-intro").textContent = preferred
      ? `Pick a time and we'll text the shop to request ${preferred.first}. You'll get a text back to confirm.`
      : "Pick a time and we'll text the shop. The first barber open claims your spot and texts you back to confirm.";
    errEl.hidden = true;
    form.hidden = false;
    done.hidden = true;
    sent.hidden = true;
    sendBtn.disabled = false; sendBtn.textContent = "Send request";
    // Phones text the shop; computers email it. Offer the other way as a backup.
    const phone = isPhone();
    modal.querySelector("#book-fine").textContent = phone || !canEmail
      ? (phone ? "Sending opens a text to the shop with your request filled in. Just hit send." : "")
      : "Sending emails your request straight to the shop. No email app needed.";
    const alt = modal.querySelector("#book-alt");
    alt.hidden = !canEmail;
    modal.querySelector("#book-alt-btn").textContent = phone ? "No texting? Email the request instead" : "Prefer to text? Send it from your phone instead";
    modal.querySelector("#book-alt-btn").dataset.mode = phone ? "email" : "qr";
    fillDays();
    modal.classList.add("open");
    form.first.focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-book]");
    if (t) { e.preventDefault(); openModal(t.dataset.book); return; }
    if (e.target === modal || e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  // Checks the form and builds the request; returns null (and shows why) if something is missing.
  function buildRequest() {
    const v = (n) => form[n].value.trim();
    const digits = v("phone").replace(/\D/g, "");
    let msg = "";
    if (!v("first") || !v("last")) msg = "Please enter your first and last name.";
    else if (digits.length < 10) msg = "Please enter a phone number the shop can text back.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) msg = "Please enter a valid email.";
    else if (!form.day.value || !form.time.value) msg = "Please pick a day and time.";
    if (msg) { errEl.textContent = msg; errEl.hidden = false; return null; }
    errEl.hidden = true;

    const when = `${fmtDay(selectedDate())} at ${fmtTime(Number(form.time.value))}`;
    const barber = preferred ? window.FADEU.util.fullName(preferred) : "Next available";
    const body = [
      "FADE U APPOINTMENT REQUEST",
      `Name: ${v("first")} ${v("last")}`,
      `Phone: ${v("phone")}`,
      `Email: ${v("email")}`,
      `When: ${when}`,
      `Barber: ${barber}`,
      "(sent from the Fade U website)"
    ].join("\n");
    return {
      body, when, barber,
      name: `${v("first")} ${v("last")}`, phone: v("phone"), email: v("email"),
      smsUrl: "sms:" + shop.phone + "?&body=" + encodeURIComponent(body)
    };
  }

  // Emails the request to the shop through Web3Forms.
  function sendEmail(r) {
    sendBtn.disabled = true; sendBtn.textContent = "Sending…";
    // Sent as a plain form (no custom headers) so browsers don't need an extra permission check first.
    const fd = new FormData();
    Object.entries({
      access_key: shop.emailFormKey,
      subject: `Appointment request: ${r.name}, ${r.when}`,
      from_name: "Fade U website",
      name: r.name,
      email: r.email,            // replying to the email goes to the client
      phone: r.phone,
      when: r.when,
      barber: r.barber,
      message: r.body
    }).forEach(([k, val]) => fd.append(k, val));
    if (form.botcheck.checked) fd.append("botcheck", "on");
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fd
    }).then((res) => res.json().catch(() => ({})).then((j) => {
      if (!res.ok || j.success === false) throw new Error(j.message || "Send failed");
    })).then(() => {
      form.hidden = true; done.hidden = true; sent.hidden = false;
      sent.querySelector("#book-sent-msg").textContent =
        `Thanks, ${form.first.value.trim()}! The shop got your request and will text you at ${r.phone} to confirm.`;
      sent.querySelector("#book-sent-text").textContent = r.body;
      sent.querySelector("[data-close]").focus();
    }).catch(() => {
      sendBtn.disabled = false; sendBtn.textContent = "Send request";
      if (isPhone()) {
        errEl.textContent = "Couldn't send the email. Tap Send request to text it instead, or call the shop.";
        errEl.hidden = false;
      } else {
        showFinishOnPhone(r.smsUrl, r.body, "We couldn't send that by email.");
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = buildRequest();
    if (!r) return;
    if (isPhone()) {
      window.location.href = r.smsUrl;
      closeModal();
    } else if (canEmail) {
      sendEmail(r);
    } else {
      showFinishOnPhone(r.smsUrl, r.body);
    }
  });

  // The backup option under the Send button.
  modal.querySelector("#book-alt-btn").addEventListener("click", (e) => {
    const r = buildRequest();
    if (!r) return;
    if (e.currentTarget.dataset.mode === "email") sendEmail(r);
    else showFinishOnPhone(r.smsUrl, r.body);
  });
})();
