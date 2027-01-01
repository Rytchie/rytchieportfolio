# Project editor setup

The portfolio reads project entries and blog posts from Sanity. After this one-time setup, add and publish content in the editor at `/studio` without changing the source code.

1. Create a Sanity project and a dataset named `production` at [sanity.io/manage](https://www.sanity.io/manage). Copy the project ID.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`. Keep the dataset as `production` unless you created a different one.
3. In the Sanity project API settings, add `http://localhost:3000` and your deployed portfolio origin under CORS origins. Enable **Allow credentials** for both origins; the Studio needs the signed-in Sanity session to load. Create an API token with write access and set it as `SANITY_API_WRITE_TOKEN` in `.env.local`.
4. Run `npm run sanity:seed` once to upload the current project previews and create the four existing project records. The importer skips records it already imported.
5. Run `npm run dev`, visit `http://localhost:3000/studio`, sign in to Sanity, then create and publish projects or blog posts there.

Published changes appear on the portfolio within about a minute. For a private dataset, also create a read-only token and set `SANITY_API_READ_TOKEN`; it is used only by the server and must not use a `NEXT_PUBLIC_` name. Add the project ID, dataset, and optional read token to the deployment environment and redeploy.

Use the required fields in the editor: title, URL slug, date, short label, status, card description, case-study overview, category, image, image description, and at least one highlight. “Show on homepage” controls whether the project appears among the selected homepage cards.

For a blog post, provide a title, slug, summary, cover image and description, publish date, category, and article body. Use the body editor for headings, links, lists, quotes, inline images, and code blocks; code blocks are syntax-highlighted on the published article page. Published posts appear at `/blog` and have individual `/blog/<slug>` pages.

## Vercel deployment

Import the repository in Vercel and select the directory containing `package.json`; Vercel detects Next.js and uses `npm run build`. Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET=production` to the Vercel environment. If the dataset is private, also add the server-only `SANITY_API_READ_TOKEN`. Do not add `SANITY_API_WRITE_TOKEN` to Vercel; it is only needed for the local seed importer. Add the deployed site origin to Sanity CORS and enable **Allow credentials** so `/studio` can sign in.
