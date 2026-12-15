# Deployment guide

This project builds to static files. Do not connect or modify the existing BISMI domain. Public deployment requires the owner’s approval.

## 1. Run locally

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

Use the preview URL to inspect the production build. Check a nested path such as `/packages/munnar` directly and refresh it.

## 2. Push to GitHub

Create a repository under the intended account. From a normal Git checkout, run the following, replacing the remote URL with the new repository URL.

```bash
git init
git add .
git commit -m "Build BISMI travel redesign concept"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

If the project already has Git history, omit `git init` and check existing remotes with `git remote -v` before adding one. Review files before pushing. The lockfile and local images belong in the repository. `node_modules` and `dist` are ignored.

## 3. Import into Vercel

After confirming the account plan permits the intended use, create a project in Vercel and import the GitHub repository. Select Vite as the framework preset.

| Setting               | Value           |
| --------------------- | --------------- |
| Install command       | `npm install`   |
| Build command         | `npm run build` |
| Output directory      | `dist`          |
| Environment variables | None            |

`vercel.json` supplies the SPA fallback for client-side routes. Static image and build asset paths remain directly accessible.

## 4. Preview deployment

Use a preview branch or a Vercel preview deployment for review. Check the home page, a nested package and vehicle URL, refresh behavior, images, mobile navigation and the enquiry preview. Verify no enquiry is transmitted. Review the hosting plan and access settings before sharing the preview link.

## 5. Cloudflare Pages alternative

Import the repository into Cloudflare Pages. Use `npm run build` as the build command and `dist` as the output directory. Set Node.js to version 22 if needed. Add an SPA fallback using a `public/_redirects` file containing `/* /index.html 200` before building. Verify direct navigation and assets in the deployed preview.

## 6. Future custom domain

After client authorization, add the approved domain in the host’s project settings and follow the host’s DNS instructions. Coordinate DNS changes with the domain owner. The existing BISMI domain is outside the scope of this demo.

## 7. Production SEO and launch

Obtain approval for the business details, branding, images, legal copy and enquiry handling. Remove the concept notice in `src/components/Layout.jsx` and `src/pages/Home.jsx`, remove the robots meta tag in `index.html`, and update `public/robots.txt` to allow crawling. Replace demo descriptions in `src/App.jsx`. Add an approved canonical domain, sitemap and production metadata only after the domain is confirmed. Consider prerendering routes for social previews and search crawlers. Obtain legal review of the draft policies and replace the demo enquiry flow with a secure, consent-based integration before accepting real data.
