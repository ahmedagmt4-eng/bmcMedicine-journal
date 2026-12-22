# BMC Medicine Journal — Platform Prototype

Independent academic journal platform prototype built with Next.js, TypeScript, React and Supabase. The layout is inspired by common scholarly journal websites and the reference page, while using an independent implementation and visual identity.

## Current features
- Responsive journal landing page, overview, article highlights and journal information
- Articles, about, author information and journal updates pages
- Supabase browser/server client foundations
- Registration and sign-in pages
- Author dashboard and metadata submission workflow
- PostgreSQL schema and initial row-level security policies

## Local setup
1. Install Node.js 20 or newer.
2. Run npm install.
3. Create a Supabase project.
4. In the Supabase SQL Editor, run database/schema.sql first, then database/security-hardening.sql.
5. Copy .env.example to .env.local and fill in the Supabase project URL and anon/publishable key.
6. In Supabase Authentication URL settings, set the local Site URL to http://localhost:3000 and add http://localhost:3000/auth/callback to Redirect URLs.
7. Run npm run dev and open http://localhost:3000.

## Important security and production notes
- Do not commit .env.local, service-role keys, database passwords, or private manuscripts.
- New registrations receive the author role. Promote the first administrator manually from the Supabase SQL editor using the trusted user's auth UUID.
- Review and test all row-level security policies before production deployment.
- File upload, reviewer assignment UI, editorial decisions, email notifications and production monitoring are not yet connected.
- Sample article records and journal details are placeholders. Do not treat them as real publications or verified metrics.
- This is an independent prototype and is not affiliated with Springer Nature or BioMed Central. Do not use their trademarks, logo, or claim their indexing status.
