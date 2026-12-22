# BMC Medicine Journal — Static Website Prototype

A static academic journal website prototype built with Next.js, TypeScript and React. The content is maintained directly in the GitHub repository; Vercel can deploy each commit automatically.

## Project setup
- Next.js 15 / React 19
- No database
- No authentication or user accounts
- No Supabase integration
- Static content and files are served from the repository

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Add an article
1. Upload the article PDF to `public/articles/`.
2. Add or edit the article record in the relevant page/data file under `src/`.
3. Set the PDF path to `/articles/your-file-name.pdf`.
4. Commit and push to the `main` branch. Vercel will deploy from GitHub if the repository is connected.

## Add images
Place image files in `public/images/` and reference them with paths such as `/images/cover.jpg`.

## Important project status
This is a static design and navigation prototype. Sample article titles, author names, dates, metrics, identifiers and editorial notices are illustrative unless replaced with verified information. The website does not currently provide manuscript intake, peer review, editorial accounts, indexing, journal accreditation or DOI registration. Do not represent sample records as actual publications or claim an indexing status without official evidence. Use of third-party names, logos and content must remain within the permissions and project scope that apply to you.
