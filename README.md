# 🎀🦷 Dr. Anjali — The 27th Birthday Experience

A playful, cute, interactive 27th birthday surprise website made for **Dr. Anjali B** by her favourite brother.

Built with pure **HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero paid APIs, and ready for instant deployment on **GitHub Pages**.

## ✨ What's Inside (Mobile-First!)

Built **mobile-first** for **320px–430px smartphones** (iPhone Safari & Android Chrome), with 44–54px touch targets, safe-area insets, zero horizontal overflow, touch-first interactions (no hover required, no custom cursors), and lightweight mobile animations.

1. **The Grand Entrance** — Pastel scrapbook hero sized to fit a phone screen (`100dvh`) with an interactive animated tooth character waving a sparkle toothbrush (tap it for surprise quips!) and a smooth transition button.
2. **The Interactive Gift Box** — Animated gift box with lid pop, ribbon bow, `₹0.00` price tag gag, canvas confetti burst, funny Level 27 sibling reveal, and a re-wrap button.
3. **Dr. Anjali's Dental Headquarters** — 5 interactive funny award certificates you can tap to stamp, a progress tracker, and a brotherly dental joke dispenser.
4. **Our Little Memory Lane** — All **8 real supplied photographs** (originals untouched, first 2 eager-loaded, rest lazy-loaded with intrinsic dimensions to prevent layout shift). Features a **swipeable snap-carousel with dot indicators** on phones, a **View All Grid / Swipe View** toggle, category filters (`All`, `Solo`, `Sibling Duo`), and a **full-screen swipe-friendly lightbox** with ❤️ reactions.
5. **27 Little Surprises** — 27 clickable 3D flip cards in a thumb-friendly 2-column mobile grid, plus Shuffle, Reveal All, and Reset controls.
6. **Dental Emergency — Save the Smile!** — A real 5-question multiple-choice birthday quiz with four answers per patient, instant right/wrong feedback, short explanations, a live score out of 100, progress bar, replay, and a funny Birthday Dental Superstar certificate.
7. **Interactive Birthday Cake (27 Candles)** — Mobile-safe 3-tier pastel cake fitting cleanly even at **320px**, with **27 individual tappable candles**, smoke puffs, blow-out sweep & relight button, floating pastel balloons, confetti shower, and a **Web Audio API** music-box *Happy Birthday* toggle (**OFF by default**).
8. **One Last Prescription...** — Official brother's Rx pad, cake coupon activation stamp, fine-print Easter egg, and hidden secret Easter eggs (tap the top-nav tooth logo 5 times!).

## 📁 Project Structure

```text
Anjali - B'day/
  index.html
  css/
    style.css
  js/
    script.js
  images/
    [8 original supplied photographs]
  README.md
```

## 🚀 Free Deployment with GitHub Pages

1. Create a new repository on GitHub (for example, `anjali-27th-birthday`).
2. Upload all files & folders (`index.html`, `css/`, `js/`, `images/`, `README.md`) to the root of the repository — keep the exact filenames inside `images/`.
3. Open your repository **Settings → Pages**.
4. Under **Build and deployment**, select:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
5. Click **Save**. After a minute, your live birthday link will be ready at:
   `https://<your-username>.github.io/anjali-27th-birthday/`

## 💻 Local Preview

You can simply double-click `index.html`, or run a quick local static server in this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Upgrade notes (supersedes the older photo and card descriptions above)
- Memory Lane shows 14 photos, with a Family filter and a Random memory button. `images/upright/` holds rotated copies of two sideways photos.
- "27 Little Surprises" is now "27 Unlockables". Progress is saved in the browser; Reset clears it.
- To add a photo: put it in `images/` and add an entry to the `MEMORIES` list in `js/script.js`.

Run locally: `python3 -m http.server 8000`, then open http://localhost:8000

## Birthday upgrade
`js/extras.js` and `css/extras.css` add scratch cards, a tooth-catching game, a teeth-fixing game, sibling court and a locked envelope, placed before the cake.
The envelope needs all 27 unlockables, all 6 scratch cards, one arcade round, the teeth-fixing game and sibling court.
Preview with `python3 -m http.server 8000`.
Deploy: upload the folder contents to a GitHub repository, then Settings → Pages → Deploy from a branch → `main` / root.
