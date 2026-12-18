# Wedding and Reception Invitation

A static wedding and reception invitation website for Md Iftakhar Ahmed Emon and Muntaha Noor, with an English and Bangla language switcher at the top of the page and a small sound toggle button for background audio that starts from the homepage.

## Run locally

Open `index.html` in a browser, or run a small local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

This is a plain static site. Upload the full folder to Vercel, Netlify, GitHub Pages, Cloudflare Pages, or any normal web hosting. No build step is needed.

## Add the wedding and reception details later

Open `assets/js/main.js` and fill the values at the top of the file:

```js
const INVITATION_DETAILS = {
  dateISO: "",
  weddingDateLabel: "",
  weddingTimeLabel: "",
  weddingVenueName: "",
  weddingVenueAddress: "",
  weddingMapUrl: "",
  receptionDateLabel: "",
  receptionTimeLabel: "",
  receptionVenueName: "",
  receptionVenueAddress: "",
  receptionMapUrl: ""
};
```

Example:

```js
const INVITATION_DETAILS = {
  dateISO: "2027-01-15T19:00:00+06:00",
  weddingDateLabel: "Friday, 15 January 2027",
  weddingTimeLabel: "7:00 PM onwards",
  weddingVenueName: "Wedding venue name here",
  weddingVenueAddress: "Full wedding venue address here",
  weddingMapUrl: "https://maps.google.com/...",
  receptionDateLabel: "Sunday, 17 January 2027",
  receptionTimeLabel: "7:00 PM onwards",
  receptionVenueName: "Reception venue name here",
  receptionVenueAddress: "Full reception venue address here",
  receptionMapUrl: "https://maps.google.com/..."
};
```

Set `dateISO` to the first celebration. When it is filled, the countdown appears automatically. When a map URL is filled, that event map button appears automatically.

## Background sound

The background audio file is `assets/audio/wedding-nasheed.mp3`. It tries to start on the homepage as soon as the page loads, loops, and can be paused or resumed with the small sound button at the bottom right. Most browsers block sound before the first tap or click, so if autoplay is blocked it starts on the first interaction anywhere on the homepage.

## Project structure

```text
Wedding_Invitation/
  index.html
  README.md
  assets/
    css/
      style.css
    js/
      main.js
    audio/
      wedding-nasheed.mp3
    img/
      favicon.svg
      wedding-rings-3d.webp
      reception-lantern-3d.webp
```
