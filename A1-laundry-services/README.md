# A1 Laundry Services
Responsive static HTML/CSS/JavaScript website for commercial linen washing in Barwaha and Khargone district.

## View locally
Open index.html directly in a browser. No npm install or build is required.

## Deploy to Vercel
This project is ready for Vercel Drop (https://vercel.com/drop) or Vercel CLI. Upload this ZIP to Vercel Drop or extract it, open a terminal in the extracted directory and run:
```sh
npx vercel login
npx vercel --prod
```
Choose your own account/team, new project name a1-laundry-services, Framework Preset Other, no build command, root output directory. Once the Vercel URL is known, set the canonical URL and structured-data URL in index.html.

## Updating the content
- Change BUSINESS in app.js and the corresponding HTML content and SEO metadata if the name or number changes.
- Replace the illustrative WebP photos in images/ with actual business photos, retaining filenames or updating image paths, captions and alt text.
- Replace a1-logo.png and a1-icon.png if branding changes.
- Enquiry form opens WhatsApp with a prefilled message; nothing is sent automatically and no server or database is required.
