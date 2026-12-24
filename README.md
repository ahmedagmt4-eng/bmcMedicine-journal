# Springer Nature Link — Academic Website Prototype

A responsive static academic publishing and research-discovery website built with Next.js 15, TypeScript and React. Content and files are maintained directly in this GitHub repository.

## Production domain
The intended public domain is **https://linkspringerbmc.com**. The Vercel project must have this exact domain assigned to the Production environment, with DNS records pointing to Vercel. The GitHub `main` branch is the production deployment source.

## Project architecture
- Static pages and local content stored in the repository.
- No database, authentication, user accounts or Supabase.
- Article PDFs belong in `public/articles/`; images belong in `public/images/`.
- Navigation and content pages are implemented with the Next.js App Router.

## Main pages
- Home: `/`
- Articles: `/articles`
- Article detail: `/articles/{slug}`
- Article identifier landing page: `/doi/{identifier}`
- Article reading page: `/doi/{identifier}/read` (generated for every article record with an identifier and PDF path)
- Collections: `/collections`
- Volumes and issues: `/volumes-issues`
- Online first: `/online-first`
- Journal information: `/about/*`

## Add an article
1. Upload the PDF to `public/articles/`.
2. Add its metadata to `src/data/articles.ts`, including a unique title, authors, type, date, volume, abstract, `pdfPath`, and a unique project `identifier`.
3. Use a unique project identifier for the site's internal DOI-style display. It is not a registered DOI unless separately registered with an authorized DOI registration agency.
4. Commit and push to `main`. The connected Vercel project should build and deploy the commit to the production domain.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Project status and accuracy
This is an independent website prototype. Sample journal information and article metadata must be verified before being represented as factual publication records. The project does not itself provide journal acceptance, peer review, official indexing, or DOI registration. Third-party names, logos and content must only be used within the permissions and project scope that apply.
