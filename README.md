# MARVEL UNIVERSE — THE ULTIMATE CHRONICLES
**The Journey Through Marvel History, Heroes, Villains & Multiverse**  
Volume 01 edition · Presented by **ZEN CREATIVITY** · **@zencreativity27**

This is a buildless, static, independent fan encyclopedia. The reader, artwork and content are included. No login, backend, API key, npm install, analytics or CDN is needed.

## Mobile e-book edition

Open the cover in the default page mode. Swipe left to advance or right to return; scroll vertically within longer pages. On phones, the top menu opens chapters, settings, languages and reader tools. Portraits are original stylised fan illustrations, not official stills, and story-specific source links remain on the same page.

## Publish it on free GitHub Pages (Android or desktop)

1. Unzip the package. Open a **new** GitHub repository named `zen-marvel-chronicles`. Select **Public** for free Pages on a personal account. Do not reuse your textile or other repositories.
2. Upload the **contents** of the extracted `zen-marvel-chronicles` folder to the new repository’s `main` branch, retaining the folder structure. Do not upload the ZIP or a second nested project folder. The repository root must directly show `index.html`, `css/`, `js/`, `data/` and `assets/`. On a phone, using the desktop view and a file manager, Git is generally easier than browser upload for nested folders. If the file picker skips the hidden `.nojekyll`, create an empty `.nojekyll` file at the root through GitHub’s Add file menu. See the Git commands below as an alternative.
3. In the new repository, go to **Settings → Pages → Build and deployment → Deploy from a branch**. Choose **main** and **/(root)**, then **Save**.
4. Visit the URL shown under **Settings → Pages** after deployment. The standard address is `https://YOUR-GITHUB-USERNAME.github.io/zen-marvel-chronicles/`. A trailing slash is recommended.
5. Load it online once, then reopen after the offline cache is ready. Android Chrome: menu → Install app / Add to Home screen. iPhone Safari: Share → Add to Home Screen. Your exact options depend on browser and OS.

For the approved repository `affushk/altaf-ios-panel`, set GitHub Pages to the separate `marvel-pages` branch and `/(root)`. The launcher's `main` branch is unchanged.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

If you have Git on your computer, create the new empty GitHub repository first (do not initialize it with a README), then run these commands **inside the extracted folder**:

```sh
git init -b main
git add .
git commit -m "Publish ZEN Marvel Chronicles"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/zen-marvel-chronicles.git
git push -u origin main
```

## Open and test locally

Do not double-click the HTML: browsers limit dataset requests and service workers on `file://`. For the same subfolder layout as Pages, open a terminal in the **parent** of the extracted folder:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://localhost:8080/zen-marvel-chronicles/`. After a successful first online visit, cached text and bundled illustrations are available offline. Official cover/reader links are external and require internet. Progress, favourites and bookmarks are stored per browser and origin, not synced. Narration uses text-to-speech voices available on your device; Hindi and Roman Hinglish pronunciation varies. App install and native fullscreen differ by browser; the reader also provides a distraction-free mode. In page mode Print outputs the current chapter; Scroll mode prints all loaded chapters. Use the browser's “Save as PDF” if available.

## Source files and future editions

- `data/chapters.json` is the reader’s catalog. Each item has a stable numeric ID, original English title, translated copy, facts and sources. Use an optional `titles` dictionary for translated display titles, `timelineYears` for carefully verified real-world years, and `related` for connected numeric chapter IDs.
- `data/characters.json`, `stories.json`, `timeline.json`, `mcu.json`, `sources.json` and `translations.json` provide editable companion data and the citation index. `data/quiz.json` drives the quiz.
- To add a section, append its translated name and ID range to the `volumes` list in `js/languages.js`, keeping previous IDs stable. Add chapters and update the companion indexes as needed. Add public artwork assets to the service worker’s paths, then increment the cache version in `sw.js` before publishing. Do not copy source URLs from another fan site without checking the original edition and permissions.
- A timeline entry uses publication/release years, not story dates. Chapter 109 separately explains fictional order. A year showing no entries means this edition did not index any, not that Marvel published nothing that year.
- English issue names, credits, dates, universe designations and bibliographic fields remain in their original form across reading languages. Major summaries may spoil endings. This guide is selective, not an exhaustive issue-by-issue bibliography.
- Original covers and character art are linked through their source catalog pages. No Marvel cover usage permission is implied; this package does not bundle or hotlink Marvel’s images or reproductions of comic pages. All packaged illustrations are original editorial graphics for this site; they are explicitly marked as such.

This is an unofficial, independent fan-made educational reference guide. Marvel characters, comic covers, trademarks and artwork belong to their respective rights holders. This website is not affiliated with or endorsed by Marvel or Disney.

## Editorial visuals and typography

Tap **Aa** to change text size, font family, or line spacing. Your reading preferences are saved on this device. Artwork comes from referenced studio press material released for sharing or the official video publisher’s embeddable previews; third-party artwork is not bundled in the offline cache. Where no approved visual is available, the reader links to the original source instead. MCU publicity is labeled as such and is never substituted as an original comic cover. The book is an independent, non-commercial editorial reference and is not endorsed by Marvel or Disney.

### Full-book Phone Fit PDF

Use **Download PDF · Phone Fit** on the cover or in Settings. One downloadable Hinglish PDF includes all 114 chapters, bookmarked navigation, selected editorial press stills and clickable official-artwork links. The page aspect ratio matches the Indian realme 15 5G (1280 × 2800); viewer controls may leave a small margin. The PDF is static: use the website reader for swipe animations and adjustable typography. The PDF is not pre-cached with the web app; once saved, a PDF viewer can open it offline.
