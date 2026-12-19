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

## Wedding and reception details

The details are set at the top of `assets/js/main.js` in `INVITATION_DETAILS`, with English and Bangla labels.

Wedding: Monday, 21 December 2026 at 2:00 PM, Aliganj, Hajiganj, Chandpur.
Reception: Tuesday, 22 December 2026 at 2:00 PM, Suchipara, Shahrasti, Chandpur.

The countdown counts to the wedding. Each event card has a Google Maps search link for its address.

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
