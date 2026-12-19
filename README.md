# Benjamin Tuyishime — Portfolio

A static four-page portfolio built with HTML, CSS and vanilla JavaScript.

## Main pages
- `index.html` — Home
- `work.html` — Work
- `about.html` — About
- `contact.html` — Contact

## Work categories
The Work page and homepage category links contain **only these three collections**:
1. Illustrations — `assets/illustrations/`
2. Children's Books — `assets/children-Books/`
3. Concept Art — `assets/Concept-Art/`

Animation, Merchandise and Social Media are not separate Work categories in this version.

## Illustrations gallery
The Illustrations collection includes 10 supplied artworks, converted from TIFF to optimized JPG. The gallery shuffles their order on each page load and reveals each artwork's title at the bottom on hover. Titles remain visible on small touch screens.

## Add more artwork
Place optimized JPG, PNG or WebP files in the matching category folder:
- `assets/illustrations/`
- `assets/children-Books/`
- `assets/Concept-Art/`

The 10 illustration images are already included. The Children's Books and Concept Art folders are prepared for your artwork. Keep the original TIFF files safely on your computer; browsers do not reliably display TIFF images. For GitHub's browser uploader, keep each file below 25 MB; ideally optimize portfolio images to around 1–3 MB each.

For the Illustrations gallery, the supplied ten images and their display names are already connected in `script.js`. When adding new images to that gallery, add their filenames and titles to the `illustrationFiles` list in `script.js`. Children's Books and Concept Art currently appear as category collection cards until their images and project titles are connected to the gallery.

## Update your information
Edit `site-content.js` to update your biography, email, phone and social profile links. Do not add passwords, API keys or private credentials.

## Colors
The selected category colors are:
- Home: `#03A470`
- Illustrations: `#DF2331`
- Children's Books: `#FEB937`
- Concept Art: `#45D6F4`
- About: `#DAE61A`
- Contact: `#407CBF`

## Deploy to your existing GitHub + Vercel setup
1. Extract this ZIP on your computer.
2. Back up your current GitHub repository first.
3. Upload the **contents** of this folder to the root of your existing `Creative-portfolio` repository — not the ZIP and not the enclosing folder.
4. Keep the `assets` folder and its three category subfolders in the same structure.
5. Commit the changes. Vercel should deploy automatically if this repository is connected to your existing Vercel project.
6. Check the Vercel deployment status, then test `https://benjatuyishime.com` and `https://www.benjatuyishime.com`.

Do not change your Namecheap DNS or Vercel domain settings for this content update. Review any existing custom `vercel.json` rewrites/redirects before replacing that file.

## Security and privacy
- The public email and phone are displayed because they were intentionally supplied for the portfolio.
- Never store passwords, API keys or credentials in front-end files or a public repository.
- The contact email uses a `mailto:` link and the phone uses a WhatsApp link. No contact form backend is included.
- The security headers in `vercel.json` are a baseline, not a complete security audit.
Portfolio deployment update — triggering the latest Vercel build.
