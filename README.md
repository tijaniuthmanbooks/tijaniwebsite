# Tijani Uthman, book editor website

## Fastest way to get it live (about 2 minutes, no file limits)
1. Unzip this file. You get one folder.
2. Open https://app.netlify.com/drop in your browser and sign up free.
3. Drag the whole unzipped folder onto the page. Your website is live with a link you can send to a client straight away.
4. Open `your-link/check.html`. It must say "All 94 files are present".

## Deploy with GitHub and Vercel
GitHub's web upload accepts about 100 files at a time, so do two uploads and commit after each:
1. The loose files in the folder (the pages, css, js, txt, xml, `content`, `build` and the hidden `.github` folder).
2. The `assets` folder (72 files).
Then in Vercel: import the repository, framework "Other", leave build command and output directory empty.

After it is live, open `your-site/check.html`. It lists any file that did not upload or arrived empty, in red. Upload only those files again.

## Folder layout
- Root: HTML pages, `styles.css`, `site.js`, `contact.js`, `robots.txt`, `sitemap.xml`, `llms.txt`, `check.html`
- `assets/images`, `assets/pdf`, `assets/video`: all pictures, PDFs and the video
- `content/blog`: blog posts (edited through the CMS at https://app.pagescms.org)

## Before launch
Replace `https://YOUR-DOMAIN.com` with your real domain in all files, then submit `sitemap.xml` in Google Search Console.
