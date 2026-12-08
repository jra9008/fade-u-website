/* Fade U — barber profile page (profile.html?id=...) */
(function () {
  const { barbers, util } = window.FADEU;
  const id = new URLSearchParams(location.search).get("id");
  const b = barbers.find((x) => x.id === id);
  const el = document.getElementById("profile");

  if (!b) {
    el.innerHTML = `<h1 class="hd h-page">Barber not found</h1>
      <p class="body">That profile doesn't exist.</p>
      <a class="btn btn-navy" href="index.html">See all barbers</a>`;
    return;
  }

  document.title = util.fullName(b) + " · Fade U Barbershop";
  const ig = b.instagram
    ? `<p style="margin:14px 0 0"><a href="https://instagram.com/${util.esc(b.instagram)}" target="_blank" rel="noopener" style="font-weight:600;text-decoration:underline">@${util.esc(b.instagram)} on Instagram</a></p>`
    : "";
  const cuts = (b.cuts && b.cuts.length)
    ? b.cuts.map((c) => util.cutHTML(c)).join("")
    : Array.from({ length: 6 }, () => `<div class="tile tile-tall ph">[CUT PHOTO]</div>`).join("");
  const reviews = Array.from({ length: 2 }, () => `
    <div class="review">
      <div class="stars" aria-hidden="true">★★★★★</div>
      <p>[REVIEW ABOUT THIS BARBER]</p>
      <div class="who">[CLIENT NAME]</div>
    </div>`).join("");

  el.innerHTML = `
    ${util.photoHTML(b, "profile-photo")}
    <h1 class="hd" style="margin:0 0 6px;font-size:clamp(44px,8vw,72px)">${util.nameHTML(b)}</h1>
    <div class="eyebrow" style="font-size:13px;margin-bottom:18px">${util.esc(b.title)}</div>
    ${util.bookButton(b, "btn-red")}
    ${ig}
    <div style="margin:28px auto 0;max-width:560px">
      ${b.bioHeading ? `<h2 class="hd" style="font-size:30px;margin:0 0 14px">${util.esc(b.bioHeading)}</h2>` : ""}
      ${[].concat(b.bio).map((p) => `<p class="body" style="margin:0 0 16px">${util.esc(p)}</p>`).join("")}
    </div>

    <h2 class="hd h-sub">Recent cuts</h2>
    <div class="grid grid-cuts">${cuts}</div>

    <h2 class="hd h-sub">What clients say</h2>
    <div class="grid grid-reviews">${reviews}</div>

    <div style="margin-top:32px">${util.bookButton(b, "btn-navy")}</div>`;
})();
