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

## Editing
- **Shop info, hours, barbers, booking links:** `assets/js/config.js` — change it once, every page updates.
- **Colors/fonts/layout:** `assets/css/style.css` (colors are at the top).
- **Photos:** drop files in `assets/img/` and point to them in `config.js` (barbers) or `gallery.html` (cuts).
- Anything in `[BRACKETS]` is placeholder copy waiting for real content.

## Booking
Until a booking system is connected, "Book" buttons open a popup that drafts a
text message to the shop (name, barber, time). To use a real booking page,
paste its link into `shopBookingUrl` or a barber's `bookingUrl` in `config.js`.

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
