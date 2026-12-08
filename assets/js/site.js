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

  /* ---------- Header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    if (page === "barber") {
      header.innerHTML = `
        <div class="slim">
          <a class="btn btn-white" href="index.html">← All barbers</a>
          <a href="index.html" aria-label="Fade U home"><img src="assets/img/logo.jpg" alt="Fade U Barbershop"></a>
        </div>
        <div class="pole" aria-hidden="true"></div>`;
    } else {
      const tabs = [["home", "index.html", "Home"], ["about", "about.html", "About"], ["gallery", "gallery.html", "Gallery"], ["reviews", "reviews.html", "Reviews & Location"]];
      header.innerHTML = `
        <div class="hero">
          <a href="index.html" aria-label="Fade U home"><img class="hero-logo" src="assets/img/logo.jpg" alt="Fade U Barbershop"></a>
          <p class="hero-tag">${esc(shop.tagline)}</p>
          <div class="btn-row">
            ${nextAvailableButton("btn-red")}
            <a class="btn btn-white" href="${tel}">Call ${esc(shop.phoneDisplay)}</a>
          </div>
          <div class="hero-info">
            <a href="${mapsUrl}" target="_blank" rel="noopener">${esc(shop.address)}, ${esc(shop.city)}</a><br>${esc(hoursLine)}
          </div>
        </div>
        <div class="pole" aria-hidden="true"></div>
        <nav class="tabs" aria-label="Main">
          ${tabs.map(([id, href, label]) => `<a class="btn tab" href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        </nav>`;
    }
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
        <a href="index.html">Barbers</a><a href="about.html">About</a><a href="gallery.html">Gallery</a><a href="reviews.html">Reviews &amp; Location</a>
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
     No booking system is connected yet, so this builds a text message
     to the shop with the client's name, barber and time. */
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "book-title");
  modal.innerHTML = `
    <form class="modal-box" id="book-form">
      <h3 class="hd" id="book-title">Next up gets you</h3>
      <p id="book-intro">Send the shop a quick text. The first barber open claims you and texts back with who and when.</p>
      <label class="field">Your name<input name="name" required autocomplete="name" placeholder="First name"></label>
      <label class="field">Barber
        <select name="barber">
          <option value="any">Next available</option>
          ${barbers.map((b) => `<option value="${esc(b.id)}">${esc(window.FADEU.util.fullName(b))}</option>`).join("")}
        </select>
      </label>
      <label class="field">When
        <select name="when">
          <option>As soon as possible</option><option>Later today</option><option>Tomorrow</option><option>This week</option>
        </select>
      </label>
      <div class="btn-row" style="margin-top:20px">
        <button class="btn btn-red" type="submit">Text the shop</button>
        <button class="btn btn-cream" type="button" data-close>Cancel</button>
      </div>
      <p style="margin:18px 0 0;font-size:13px">Rather talk? <a href="${tel}" style="text-decoration:underline">Call ${esc(shop.phoneDisplay)}</a></p>
    </form>`;
  document.body.appendChild(modal);
  const form = modal.querySelector("form");
  let lastFocus = null;

  function openModal(barberId) {
    lastFocus = document.activeElement;
    form.barber.value = barberId || "any";
    const b = barbers.find((x) => x.id === barberId);
    modal.querySelector("#book-title").textContent = b ? "Book with " + b.first : "Next up gets you";
    modal.classList.add("open");
    form.name.focus();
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

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const b = barbers.find((x) => x.id === form.barber.value);
    const who = b ? window.FADEU.util.fullName(b) : "the next available barber";
    const body = `Hi Fade U! This is ${form.name.value.trim()}. I'd like to book with ${who} — ${form.when.value.toLowerCase()}. (sent from the website)`;
    window.location.href = "sms:" + shop.phone + "?&body=" + encodeURIComponent(body);
    closeModal();
  });
})();
