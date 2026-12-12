# Connections — a collage book

A private collection for a small circle of friends. The page is encrypted with
[StaticCrypt](https://github.com/robinmoisson/staticrypt) and opens only with the
shared password (ask Oleksandr). "Remember me" keeps you signed in on that device
for 30 days.

## What is in this repository

- `index.html`: the password page. The whole book is inside it, encrypted
  (AES-256, key derived from the password with PBKDF2). There is no readable text
  of the book in this repository.
- `assets/`: styles, script, fonts and images. No poem or excerpt text lives here.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

## Where the source is

The readable source (`index.html` before encryption, the texts and the generator)
is kept off GitHub on purpose, in `/workspace/collage-book/site-src` on the
assistant's box. Never commit a plaintext `index.html` here: this repository is
public. Earlier commits (before the site was locked) contain only the first public
version, which had no full published translations.

## Rebuilding

1. Regenerate the plaintext page: `python3 tools/gen.py` (writes `site-src/index.html`).
2. Encrypt it with the shared password from the environment, never typed on the
   command line or committed:
   `STATICRYPT_PASSWORD="$CONNECTIONS_SITE_PASSWORD" npx staticrypt site-src/index.html --remember 30 -t tools/password_template.html ...`
3. Copy the encrypted `index.html` and `assets/` here, commit, push.

Keep the same salt (`.staticrypt.json`, also kept off GitHub) so "remember me"
keeps working between rebuilds. Changing the password means telling every friend.

## Credits

Typefaces: EB Garamond and Cormorant Garamond (SIL Open Font License), self-hosted.
Franz von Stuck, *Die Sünde* (1893), public domain. Song thumbnails from YouTube.
