# Springer Nature Link — Academic Website Prototype

A responsive, static academic publishing and research-discovery website built with Next.js 15, TypeScript and React. Content and files are maintained directly in this GitHub repository; Vercel can deploy each commit automatically.

## Project architecture
- Static pages and local content stored in the repository.
- No database, authentication, user accounts or Supabase.
- Article PDFs belong in `public/articles/`; images belong in `public/images/`.
- Navigation and content pages are implemented with the Next.js App Router.

## Main pages
- Home: `/`
- Journal finder: `/journal-finder`
- Publish with us: `/publish`
- Track research (static information page): `/track-research`
- BMC Medicine journal profile: `/journal/bmc-medicine`
- Articles: `/articles`
- Collections: `/collections`
- Volumes and issues: `/volumes-issues`
- Online first: `/online-first`
- About, editorial board, editorial policies and ethics pages: `/about/*`
- Books, subjects, calls for papers, saved research and cart: linked from the homepage.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Add an article
1. Upload the PDF to `public/articles/`.
2. Add the article metadata to the static article data/page file under `src/app/articles/`.
3. Set the PDF path to `/articles/your-file-name.pdf`.
4. Commit and push to `main`; Vercel deploys automatically when connected.

## Important status and accuracy notes
This is a design and navigation prototype. Sample article records, authors, dates, journal metrics, calls for papers, book covers and editorial details are illustrative unless replaced with verified material. The project does not provide live journal recommendation, open-access funding eligibility, manuscript tracking, account sign-in, saved-user data, shopping checkout, manuscript submission or peer-review services. No indexing, impact factor, ISSN or DOI registration status should be claimed without official verification. Third-party names, logos, imagery and content must only be used within the permissions and project scope that apply.
