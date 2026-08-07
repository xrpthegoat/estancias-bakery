# Estancia's Bakery — estanciasbakery

Conversion-focused site for Estancia's Bakery, 92 Evergreen St, Bridgeport CT.
Static HTML/CSS/JS. No build step, no server, no monthly cost.

**Live:** https://xrpthegoat.github.io/estancias-bakery/

---

## How leads reach her phone

There is no backend and no contact form. The "Design your cake" wizard turns the
customer's answers into a **pre-written text message** and opens their own Messages
app addressed to **(203) 726-7730**. They press send; it arrives as a normal SMS.

Every step also offers **WhatsApp**, **Call**, and **Copy message** (for desktop,
where `sms:` links often don't work).

**The one caveat:** a customer who taps "Send as a text message" and then abandons
their Messages app never actually sends it, and you'd have no record of them. To
close that gap, paste a free Formspree/Zapier/Make webhook URL into `leadWebhook`
in `js/app.js` — every completed order is then also posted there, silently, as a
backup copy.

---

## Changing things

Everything you'd normally want to change lives in **one block at the top of
`js/app.js`**:

```js
const CONFIG = {
  phone:        '+12037267730',   // where texts and calls go
  phoneDisplay: '(203) 726-7730',
  whatsapp:     '12037267730',
  leadWebhook:  '',               // optional backup capture
  hours: { 0:[6,14], 1:null, 2:[6,20], ... }   // 0=Sun … 6=Sat, null = closed
};
```

Changing `hours` updates the live "Open now / Closed" badge, the hours table, and
the footer all at once. If the phone number changes, change it in `CONFIG` **and**
in the three `tel:` links in `index.html` (footer, address block, sticky bar).

### Adding a new cake photo

1. Drop the image in `img/gallery/` as a `.webp` (portrait, ~480×640 is plenty).
2. Add one line to the `GALLERY` array in `js/app.js`:

```js
{ f:'cake-newone', c:'infantil', es:'Descripción en español', en:'English caption' },
```

`c` is the filter category: `infantil`, `cumple`, `bodas`, `tema`, or `pan`.

### Publishing a change

```bash
git add -A && git commit -m "update" && git push
```

GitHub Pages redeploys in about a minute.

---

## Photos

All cake photos are her own, saved from
[@estanciasbakery](https://www.instagram.com/estanciasbakery/) on 2026-08-07.
Nothing on this site is AI-generated or stock. The shop photo is cropped from one
of her reels to remove the caption overlay.

Source files are kept in `img/real/` (originals) — `img/gallery/` holds the
optimized webp versions the site actually loads.

---

## Getting a real domain

The GitHub Pages URL works, but `estanciasbakery.com` (~$12/yr) is what a business
this good should have. Once she buys one:

1. Add a file named `CNAME` containing just `estanciasbakery.com`.
2. Point the domain's DNS at GitHub Pages.
3. Search-and-replace `https://xrpthegoat.github.io/estancias-bakery/` with the new
   URL in `index.html`, `sitemap.xml` and `robots.txt`.

---

## Bilingual

Spanish is the default; the site switches to English automatically if the visitor's
phone is set to English, and either way there's an ES/EN toggle top-right. All copy
lives in the `I18N` object in `js/app.js`. The order message is generated in
whichever language the customer used.
