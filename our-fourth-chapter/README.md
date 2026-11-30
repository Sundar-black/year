# Our Fourth Chapter — Anniversary Surprise

A responsive, interactive anniversary microsite made for a 4-year relationship. It runs as a simple static website: no React, no npm install, no database, and no API keys.

## Run it in Google Antigravity

1. Extract the `our-fourth-chapter.zip` folder.
2. Open Google Antigravity.
3. Choose **Open Folder** and select the extracted `our-fourth-chapter` folder.
4. Open `index.html`.
5. Run it with the **Live Server** extension (right-click `index.html` → **Open with Live Server**). If Live Server is not installed, install it from the Extensions panel. You can also use a terminal in this folder and run `python -m http.server 5500`, then open `http://localhost:5500` in your browser.

## Add your own photos

Copy your photos into the `assets` folder and use these exact file names:

| File name | Where it appears |
|---|---|
| `our-first-photo.jpg` | Intro / first chapter photo |
| `memory-01.jpg` | Stop 1 — first hello |
| `memory-02.jpg` | Stop 2 — mall day |
| `memory-03.jpg` | Stop 3 — little date |
| `memory-04.jpg` | Stop 4 — our little world |
| `our-favourite-photo.jpg` | Final chapter and last walk stop |

You can use `.png` or `.webp` too, but if you do, update the matching file name in `index.html` and `script.js`.

**Photo tip:** Portrait photos work best for the memory frames. Use photos you both are comfortable sharing. Keep the project folder private until you choose where to publish it.

## Personalise the words

Open `script.js` and edit the `stops` array to change each location title, story, quote, photo path, and caption. Edit the text in `index.html` for the intro and final letter. Replace “Your person” with your name and “my love” with her nickname if you prefer.

The example text is intentionally generic so you can make it sound like your real relationship. Add specific moments only you both know — that will make the surprise much more meaningful.

## Add a song

Put an MP3 you have permission to use at `assets/song.mp3`. The Music button will play / pause it. Browsers require a user click before audio can start.

## Publish it

This is a static site. You can host the folder on GitHub Pages, Netlify, or Vercel. Before publishing, add your photos, check the page on a phone, and remember that anyone with the public link may be able to view the photos.

## Project files

- `index.html` — page structure and all visible text
- `styles.css` — visual design and mobile layout
- `script.js` — chapters, walking interaction, love notes, gallery, letter, and optional music
- `assets/mall-walk.png` — original generated mall background scene
- `assets/` — add your own photos and optional song here
