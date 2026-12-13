# Pocky — booth prototype

A standalone, full-screen version of the Pocky prototype. It runs in any phone
browser, with no login and no build step. Everything happens on the phone:
the account is "Tester". What visitors add is saved on that phone only; nothing is sent anywhere.

## Put it online (pick one)

**Netlify Drop (quickest, no account needed to try)**
1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. You get an https link. Open it on the booth phone.

**GitHub Pages**
1. Make a new repository and upload everything in this folder (index.html at the top level).
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute the site is at https://<your-name>.github.io/<repo>/

It has to be served over **https**: the live camera only works on https pages.

## On the booth phone

- Open the link in Safari (iPhone) or Chrome (Android).
- **Add to Home Screen** (Share → Add to Home Screen / ⋮ → Install app).
  Opened from the home-screen icon, it runs full screen without browser bars.
- **Everything visitors add stays.** New words, photos, comments, likes, saved words,
  collections and chats are kept on the phone, so the collection grows visitor by
  visitor. Reloading the page or restarting the phone doesn't lose them.
- Always open it the same way (the home-screen icon). On iPhone, the home-screen app
  and a Safari tab keep separate data.
- **Works offline.** After the app has been opened once with internet, it keeps working
  without Wi-Fi or data, including reloads.
- **Nothing gets lost when the app is closed.** It saves within a fraction of a second
  and again whenever the app is hidden, closed or the screen locks. When it's opened
  again it comes back to the same screen, including a half-written word.
- **Keeps the screen on** while the app is open (Android Chrome, iPhone iOS 16.4+).
- **Booth tools** (only for you): tap the yellow **POCKY** logo 5 times quickly.
  - *Save a backup file* — saves all words and photos as one file (AirDrop it, save to
    Files or email it). Do this at the end of each booth day.
  - *Restore from a backup file* — puts a backup back, e.g. on a second phone or after
    the browser data was cleared.
  - *Erase everything and start over* — back to the original demo content.
- If a screen ever fails to draw, the app shows a "Back to the feed" button instead of
  a blank page. No words are lost.
- Fonts and icons are bundled, so it doesn't depend on Google Fonts. It still
  needs the page to load once from your link.
- iPhone: turn on **Guided Access** (Settings → Accessibility) to lock the
  phone to the app during the event.

## Photos

The word cards show striped placeholders until you add photos. Put JPGs with
these exact names into the `img` folder and upload again; they're picked up
automatically:

- img/bakery.jpg — bakery basket, bakery counter, pretzel at the bakery
- img/bikes.jpg — bike rack on campus
- img/bins.jpg — colored bins in the courtyard, recycling bins
- img/canteen.jpg — canteen tray
- img/cards.jpg — bank card on the table, insurance card in a wallet, student ID card
- img/cinema.jpg — empty cinema hall, showtimes board
- img/closed.jpg — closed shop door
- img/contract.jpg — letter from landlord, rental contract page
- img/docs.jpg — appointment confirmation, letter in the mailbox, visa documents on a desk
- img/laptop.jpg — Moodle deadline screen, shift plan on the wall
- img/lecture.jpg — door sign at the faculty, lecture hall
- img/oat.jpg — oat drink shelf, yellow sale sticker
- img/pfand.jpg — bottle return machine
- img/pharmacy.jpg — pharmacy counter, pharmacy sign, practice door sign
- img/phone.jpg — banking app screen, flat listing on phone, video call screenshot
- img/receipt.jpg — paper receipt
- img/ticket.jpg — U-Bahn platform sign, ticket machine
- img/umbrella.jpg — apartment building door, umbrella by the door
- img/waiting.jpg — Bürgeramt queue, Bürgeramt waiting number
- img/xmas.jpg — market stalls with lights

Square-ish photos around 1000 px wide work well.

## Updating the app after the booth has started

Upload the new folder to Netlify as usual, then open `sw.js` beforehand and change
`pocky-v1` to `pocky-v2` (v3, …). The phone picks up the new version the next time
the app is opened with internet. Words saved on the phone are kept.
