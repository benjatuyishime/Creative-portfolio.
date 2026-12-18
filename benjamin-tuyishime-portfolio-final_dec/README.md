# Benjamin Tuyishime — Portfolio website

A static four-page portfolio built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home
- `work.html` — Work gallery with category filters
- `about.html` — Biography
- `contact.html` — Email, phone and social links

## Update your information
Edit `site-content.js`. It contains your name, title, location, tagline, biography, email, phone and social media links. Do not add passwords, API keys or private credentials.

## Update colors and fonts
Edit the CSS variables at the top of `style.css`:
- `--home: #03A470`
- `--illustrations: #DF2331`
- `--children-books: #FEB937`
- `--animation: #F38B09`
- `--merchandise: #45D6F4`
- `--social-media: #0E7CE3`
- `--about: #DAE61A`
- `--contact: #407CBF`

Fonts are Manrope for headings and DM Sans for body copy, loaded from Google Fonts. A network connection is needed for those fonts; system fallbacks are included.

## Add your artwork
Place images in the matching folders under `assets/`. The homepage currently includes the Home illustration supplied during the conversation (if it was available when this package was built).
The Work page currently shows category collection cards, not individual project images. Add project gallery data and markup when you are ready to publish the actual portfolio pieces. The folders are prepared for:
- `assets/illustrations/`
- `assets/children-books/`
- `assets/animation/`
- `assets/merchandise/`
- `assets/social-media/`

## Deploy to your existing GitHub + Vercel setup
1. Download and extract this ZIP.
2. Back up your current GitHub repository by downloading its current contents or creating a branch.
3. Open the EXISTING GitHub repository connected to your Vercel project.
4. Upload the CONTENTS of this folder to the repository root (not the ZIP and not an extra enclosing folder).
5. Replace the matching old files when prompted. Keep the repository's existing project settings.
6. Commit the changes. Vercel should deploy automatically.
7. Check the Vercel deployment log, then test `https://benjatuyishime.com` and `https://www.benjatuyishime.com`.

## Important deployment note
This package includes a `vercel.json` with basic response security headers. It does not change DNS, domain registration, Vercel project settings, build settings, or environment variables. Review existing `vercel.json` settings before replacing it if your repository already has custom rewrite/redirect rules. Keep the domain connected to the same Vercel project.

## Security and privacy
- Public email and phone details are intentionally displayed because they were supplied for the portfolio.
- Do not store passwords, private API keys or credentials in front-end files or a public repository.
- The contact email uses a `mailto:` link; the phone uses a WhatsApp link. No contact form backend is included.
- The headers are a baseline, not a complete security audit. Test the site after deployment.


## Illustrations added
The Illustrations category now contains 10 supplied artworks in `assets/illustrations/`. The gallery shuffles their order each time the Work page loads. The original TIFF uploads were converted to optimized JPEGs for faster website loading; the original uploaded files are not altered.
