# Fade U Barbershop — website

Plain HTML/CSS/JS. No build step, no framework. Works on any static host
(Netlify, GitHub Pages, Cloudflare Pages, Vercel).

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: hero, barber cards, "book next available" |
| `profile.html?id=bryan` | Barber profile (one page serves every barber). `barber.html` redirects here for old links. |
| `about.html` | Shop story, barber links, hours |
| `gallery.html` | Cut photos + Instagram call-out |
| `reviews.html` | Reviews, Google review link, live map, directions |
| `events.html` | Events: upcoming first, past ones in a tap-to-open "Past events" list |

## Editing
- **Shop info, hours, barbers, booking links:** `assets/js/config.js` — change it once, every page updates.
- **Colors/fonts/layout:** `assets/css/style.css` (colors are at the top).
- **Photos:** drop files in `assets/img/` and point to them in `config.js` (barbers) or `gallery.html` (cuts).
- Anything in `[BRACKETS]` is placeholder copy waiting for real content.

## Events
Events live in the `events` list in `assets/js/config.js` (instructions are in the comment above it).
- Upcoming events show soonest first; once an event's end time (or its day, with no end time) passes,
  it moves to "Past events" automatically. With nothing upcoming, the page shows a "check back soon" note.
- The next upcoming event also shows as a red "Upcoming event" banner in the home page header.
- Each card has "Add to calendar": a Google Calendar link and an `.ics` download (iPhone, Outlook).
  Times are shop time (Eastern). With no end time, calendars get a 2-hour slot.
- Short sign-up link: https://fadeubarbershop.com/signup redirects to the current sign-up form.
  Change the form link in `signup/index.html` (three places) when there's a new event.
- Flyers go in `assets/img/events/` (plus a small `-thumb` copy for the home banner). Use a new file name
  when changing a flyer.

## Booking
- Barbers with a `bookingUrl` in `config.js` (Booksy, etc.): their "Book with…"
  buttons go straight to that page.
- "Book next available barber" (and barbers without a link) opens a request form:
  first/last name, phone, email, a day picked on a month calendar, and a
  30-minute time slot (dropdown) inside shop hours
  (`openHours`, `slotMinutes`, `bookDaysAhead` in `config.js`). Sending opens the
  client's Messages app with the request filled in, addressed to the shop phone;
  the client taps send and whoever has the shop phone texts back to confirm.
- On a computer, the form shows a "Finish on your phone" screen instead: a QR
  code that opens the same text on the client's phone, plus Copy request and
  Open Messages buttons. The QR code is made in the browser by
  `assets/js/vendor/qrcode.js` (qrcode-generator by Kazuhiko Arase, MIT license).

## Preview locally
```
python3 -m http.server 8000
```
then open http://localhost:8000

## Caching
Pages load the scripts in `assets/js/` with a timestamp, so edits to
`config.js` (bios, hours, barbers) show up on the next visit. Only
`style.css` is versioned (`?v=N`): after changing it, bump N in every HTML file:
```
sed -i 's/style.css?v=3"/style.css?v=3"/g' *.html
```

## Header video

The looping video behind the logo is `assets/video/hero.mp4` (silent, ~42 s, 720p, about 5 MB).
To replace it, compress a new clip the same way, e.g.:

    ffmpeg -i input.mov -an -vf "setpts=PTS/5,fps=30,scale=1280:-2" -t 42 -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 30 -movflags +faststart assets/video/hero.mp4

The still photo `assets/img/shop-interior.jpg` shows while the video loads, and instead of it for
visitors who have reduced motion or data saving turned on.

## Domain

The site is served at https://fadeubarbershop.com (GitHub Pages custom domain, set by the `CNAME` file).
DNS is on Cloudflare: four A records and four AAAA records for `fadeubarbershop.com` pointing at GitHub Pages,
plus a `www` CNAME to `jra9008.github.io`. All are "DNS only" (gray cloud) so GitHub can issue the HTTPS certificate.

## Booking requests by email

On a computer, "Send request" emails the request to the shop through Web3Forms (free, 250 a month).
On a phone it opens a text to the shop, with "Email the request instead" as a backup.
The Web3Forms access key is `shop.emailFormKey` in `assets/js/config.js`; requests go to the inbox it was
created with. Set it to "" to turn email off (computers then get the QR "finish on your phone" screen).
If an email fails to send, computers fall back to the QR screen.
