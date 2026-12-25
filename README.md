# A Little Birthday Surprise ♡

## Folder structure
    index.html   style.css   script.js   content.js
    photos/      music/      assets/ (optional extras)

## Add photos
Put them in `photos/` as `memory-01.jpg` to `memory-15.jpg`. Mix childhood and recent ones.
Names must match exactly (lowercase `.jpg`). Rename, don't just change the extension of HEIC/PNG files; convert them.
For 10 photos, delete the last 5 captions in `content.js`. Resize large photos to about 1200px so they load fast.

## Add music
Put these two files in `music/`:
- `background-love-song.mp3` (plays through the journey)
- `personal-dedication-song.mp3` (your song for Diii)

## Edit words
Open `content.js`. Captions are in order: first caption = memory-01. Keep the quotes and commas.
The letter sits between backticks (`).

## Run locally
Unzip, then double-click `index.html`. Or in this folder run `python -m http.server` and open http://localhost:8000

## Publish on GitHub Pages
1. Create a new repository on github.com.
2. "Add file" > "Upload files": drag in everything inside this folder (index.html must be at the top level), then commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a few minutes your link appears on that page.

Note: a free GitHub Pages site is public, including the photos and letter. Share the link only if you're both okay with that.
