# Connections — a collage book

A static, dependency-free website: poems, songs, a painting and a page of criticism, each in its original language and in English.

## Deploy on GitHub Pages (3 steps)

1. Create a new GitHub repository (for example `connections`) and upload **the contents of this folder** (`index.html`, `assets/`, `.nojekyll`, `README.md`) to the root of the `main` branch.
2. In the repository open **Settings → Pages**, set **Source: Deploy from a branch**, choose **main** and **/ (root)**, and save.
3. After a minute the book is live at `https://<username>.github.io/<repository>/`.

All paths are relative, so it also works from a project subpath, a custom domain, or just by opening `index.html`.
The `.nojekyll` file tells GitHub Pages to serve the files as they are.

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## What is where

```
index.html            the whole book: cover, contents, one <article> per chapter, colophon
assets/style.css      typography and layout
assets/book.js        small vanilla JS: contents, numbering, language switches, song players, reveals
assets/fonts/         EB Garamond + Cormorant Garamond (self-hosted, Latin + Cyrillic subsets)
assets/img/           the Stuck painting (600 px and 915 px, WebP + JPEG) and the song posters
```

There is no build step and no third-party request until a reader presses play on a song. The players load from youtube-nocookie.com.

## Adding a chapter

Each chapter is one clearly marked block in `index.html`:

```html
<!-- ═══════ CHAPTER · symonenko ═══════ -->
<article class="chapter chapter--poem" id="symonenko" data-title="…" data-title-lang="en" data-subtitle="…" data-subtitle-lang="uk" data-author="…">
  …
</article>
```

1. Copy the whole block of a chapter that has the layout you want:
   - `chapter--poem`: centred verse with an Original / English / Both switch (leave out the switch and mark `.texts` with `data-fixed` for an original-only poem, as in the Symonenko chapter) (add `chapter--long` for long poems, which gives two even columns)
   - `chapter--prose`: an excerpt with margin page notes and a pull quote
   - `chapter--painting`: the dark room with a large plate and a caption
2. Paste it where it belongs in the order and change `id` and the `data-*` attributes. The contents page is built from `data-title` (English), `data-subtitle` and `data-subtitle-lang` (the original title) and `data-author`. Then change the heading, the note, the text and the sources.
3. Verse is one `<p class="stanza">` per stanza and one `<span class="line">` per line. Set `lang` on each text block (`uk`, `de`, `en`, …) and the button label of the original language.

Roman numerals (I, II, III…) and the contents page update themselves.
Images go in `assets/img/`. Use the `<picture>` in the Stuck chapter as a pattern.

A reserved slot for **Yurko Pozayak**, the story about walking with raised hands (thought to be from the journal «Четвер»), is marked with a comment between the Dollimore and Lesya Ukrainka chapters. It is not filled in yet because the text has not been found and verified.

## Reader settings

The language switch in the top bar sets every chapter at once. Each chapter's own switch overrides it for that chapter only. Both are remembered in the browser (localStorage). Animations are turned off for readers who prefer reduced motion.

## Credits and licences

- Fonts: EB Garamond (Georg Duffner, Octavio Pardo) and Cormorant Garamond (Christian Thalmann), SIL Open Font License 1.1, from Google Fonts.
- Painting: Franz von Stuck, *Die Sünde* (1893), Neue Pinakothek, Munich. Public-domain reproduction from Wikimedia Commons.
- Rilke in English: A. S. Kline, poetryintranslation.com, used for non-commercial purposes with credit.
- English is the default reading language. The English versions of the three Ukrainian poems were made for this book and are labelled so. The published translations (Freishyn-Chirovsky for Symonenko, Gladys Evans for Lesya Ukrainka) are in copyright and are credited and linked as “see also”. No published translation of Oles’s «Чари ночі» was found. Sources for every text are listed under its chapter.
