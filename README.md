# NAVITECH TECHNOLOGIES website: React + TypeScript

The NAVITECH TECHNOLOGIES website rebuilt with React 19, TypeScript and Vite. Every page is **pre-rendered to static
HTML at build time**, so the output is plain files that work on GitHub Pages or any static host:

* no Node.js server, ASP.NET server or database at runtime;
* every URL opens directly and survives a refresh, with no hash URLs and no single-page-app fallback;
* search engines and link previews get the full page content and metadata without running JavaScript.

After the page loads, React takes over (hydration). That runs the menus, timeline, copy buttons and enquiry form, and
moves between pages without a full reload.

| | |
|---|---|
| Production domain | **https://navitechteachnologies.in/** (exact purchased spelling, "teach") |
| Previous versions (rollback) | The .NET generator and the plain HTML copy were removed from this repository on 2 December 2026. They are archived in `D:\Personal\Self\Navitech\navitech-dotnet-backup-2026-12-02.zip` and in this repository's git history. |
| Live site and public source | https://github.com/DhrumilJaiswal/navitech-website holds this source code; GitHub Actions builds it and publishes it to GitHub Pages (see section 6) |
| Migration and QA report | [docs/MIGRATION-REPORT.md](docs/MIGRATION-REPORT.md) |

## 1. Requirements

* Node.js **20.19 or newer** (22 LTS recommended). Check with `node -v`.
* npm (comes with Node.js).

## 2. Install

```powershell
npm install
```

## 3. Develop

```powershell
npm run dev
```

Open http://localhost:5173/. Changes reload instantly. The dev server renders in the browser only; use
`npm run build` and `npm run preview` (section 4) to test the real static output.

## 4. Build and test

```powershell
npm run build
```

`npm run build` runs these steps:

1. `tsc -b`: type-checks all TypeScript.
2. `vite build`: builds the browser bundle into `dist/`.
3. `vite build --ssr`: builds a temporary renderer.
4. `scripts/prerender.mjs`: writes every page to `dist/<path>/index.html`, plus `404.html`, `sitemap.xml`,
   `robots.txt` and `CNAME`.

```powershell
npm test
```

`npm test` runs the static QA checks (`scripts/qa.mjs`) on `dist/`:

* every page exists, with the right title, description, canonical URL, Open Graph, Twitter and JSON-LD tags;
* every internal link, image and icon resolves;
* WhatsApp, `tel:` and `mailto:` links are correct;
* the business facts are present;
* none of these is left in the output: the old `/navitech-website/` prefix, the misspelt domain, the old Bharuch street address, inline
  scripts or inline styles.

```powershell
npm run preview
```

`npm run preview` serves `dist/` at http://127.0.0.1:4173/ the way GitHub Pages does:

* `/about` redirects to `/about/`;
* unknown URLs get `404.html` with a real 404 status.

## 5. Project structure

```
./
  index.html              HTML shell (head tags, CSP); pages are injected here at build time
  public/                 files copied as-is: assets/brand (logo, banner, favicons), assets/images (icons, share image),
                          site.webmanifest, .nojekyll
  scripts/                prerender.mjs, qa.mjs, serve.mjs, package.mjs, build-variant.mjs
  src/
    config/               ALL editable content and business data
      site.ts             business name, proprietor, GSTIN, Udyam, address, WhatsApp, email, domain
      services.ts         the 6 services + 2 programmes (cards, menu, service pages, FAQs)
      internship.ts       programme details, tracks, fee/cohort switches (hidden while empty)
      pages.ts            URL, title and description of every page
    components/           Header, MobileDrawer, Footer, Brand, Buttons, Cards, EnquiryForm, Icon
    layouts/              SiteLayout (header, main, footer), LegalLayout
    sections/             HomeHero, PageHero/SectionHead/CtaSection/Breadcrumb, ProcessTimeline, Registration
    pages/                one component per page; ServiceDetailPage is shared by the 6 service pages
    hooks/                page metadata, scroll reveal, focus after navigation
    services/             links (WhatsApp, tel, assets), seo (head tags, JSON-LD), enquiry (form rules + message)
    styles/site.css       the original design system, copied unchanged
    styles/additions.css  small additions for the React version (address, long email)
    types/                shared TypeScript types
```

### Common edits

| To change | Edit |
|---|---|
| Phone, WhatsApp messages, email, address, GSTIN, Udyam | `src/config/site.ts` |
| A service's text, offerings, FAQs | `src/config/services.ts` |
| Internship duration, mode, fee, tracks | `src/config/internship.ts` (empty values stay hidden) |
| A page's title or description (SEO) | `src/config/pages.ts` |
| Page text | `src/pages/<Page>.tsx` |
| Colours, spacing, breakpoints | `src/styles/site.css` (CSS custom properties at the top) |

Then run `npm run build` and `npm test`.

**Rules for content:**

* No invented clients, testimonials, projects, years of experience, certifications or government empanelment.
* No PAN, Aadhaar or bank details.
* Fee and cohort date stay hidden until the proprietor confirms them in writing.
* Secrets never go in `src/`, because everything there ends up in public JavaScript.

## 6. Deploy to GitHub Pages

### Automatic deployment with GitHub Actions (current setup)

The public repository https://github.com/DhrumilJaiswal/navitech-website holds **this React source code**, not the
built HTML. On every push to `main`, the workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. installs the packages (`npm ci`) on Node 22;
2. builds and pre-renders every page (`npm run build`);
3. runs the QA checks, and stops the deploy if any check fails;
4. publishes `dist/` to GitHub Pages.

The base path is detected automatically:

* without a custom domain, the site is built for `https://dhrumiljaiswal.github.io/navitech-website/`;
* once `navitechteachnologies.in` is set as the custom domain in **Settings → Pages**, the next run builds for `/`.

One-time setup: in the repository, open **Settings → Pages → Build and deployment** and set **Source** to
**GitHub Actions**. To redeploy without a code change, open **Actions → Deploy website → Run workflow**.

To connect the domain:

1. In Hostinger DNS, the domain owner points the domain to GitHub Pages:
   * remove the Hostinger parking `A` record for `@` (`2.57.91.91`);
   * add `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   * set `CNAME` for `www` → `dhrumiljaiswal.github.io`.

   **Leave the MX, SPF, DKIM, DMARC and autodiscover records unchanged**, so the Hostinger mailbox
   `navitechinfo@navitechteachnologies.in` keeps working.
2. In **Settings → Pages → Custom domain**, enter `navitechteachnologies.in` and save.
3. Run the workflow again (**Actions → Deploy website → Run workflow**) so the pages are rebuilt for `/`.
4. When GitHub shows the certificate is ready, tick **Enforce HTTPS**.

### Manual deployment (without GitHub Actions)

```powershell
npm run build
npm run package
```

This creates:

* `deploy/github-pages/`: the files to publish;
* `deploy/navitech-react-github-pages.zip`: the same files, zipped.

The package includes `CNAME` (`navitechteachnologies.in`) and `.nojekyll`. It refuses to package a build that fails
the QA checks.

> **Only for a repository that publishes from a branch** (Settings → Pages → Source: *Deploy from a branch*), or for
> another static host. The navitech-website repository uses GitHub Actions instead (see above).
>
> Publishing this package switches GitHub Pages to the custom domain. Do it only when you have decided to serve the
> domain from GitHub. Until DNS points to GitHub, the old github.io address will redirect to the domain, which will
> still show Hostinger's content.

### Manual option A: test first on the existing project address (no domain change)

```powershell
npm run build:project-site
```

This builds `dist-project-site/` for `https://dhrumiljaiswal.github.io/navitech-website/`:

* no CNAME;
* canonical URLs still name the production domain.

Test it locally with:

```powershell
node scripts/serve.mjs dist-project-site 4174 /navitech-website/
```

To publish it, replace the files in the repository root with the contents of `dist-project-site/` and push. Keep
`.nojekyll`.

### Manual option B: go live on navitechteachnologies.in from GitHub Pages

1. Replace the repository's files with the contents of `deploy/github-pages/`, including `CNAME` and `.nojekyll`.
   Then commit and push to `main`.
2. In GitHub, open **Settings → Pages**:
   * set the source to *Deploy from a branch*, `main` / `(root)`;
   * the custom domain should show `navitechteachnologies.in`.
3. At the domain registrar or in Hostinger DNS, the domain owner points the domain to GitHub Pages:
   * `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   * `CNAME` for `www` → `dhrumiljaiswal.github.io`.

   **Leave the MX, SPF, DKIM and other mail records unchanged**, so the Hostinger mailbox
   `navitechinfo@navitechteachnologies.in` keeps working.
4. When GitHub shows the certificate is ready, tick **Enforce HTTPS**.

### Manual option C: Hostinger hosting instead of GitHub

Upload the contents of `deploy/github-pages/` (without `CNAME`) to `public_html`. No DNS change is needed, because
the domain already points to Hostinger. For the security headers, add the `.htaccess` from the original project
(`wwwroot/.htaccess` in the backup zip) after correcting the domain spelling in it.

### Rollback

* Re-publish the previous files: `html-site/` from the backup zip, or the previous commit in the GitHub Pages repository (`git revert`).

## 7. Notes

* **Icons:** the site uses the original NAVITECH icon set (`public/assets/images/icons.svg`) so the look is identical.
  No Lucide icons were needed. Add `lucide-react` only if new icons are required.
* **Enquiry form:** there is no backend. The form validates in the browser and opens WhatsApp with the message
  prefilled. It never claims a message was sent.
* **Content Security Policy:** same policy as the original. It allows only same-origin scripts and styles, so the
  code avoids inline scripts and `style="..."` attributes. JSON-LD data blocks are allowed.
* **No tracking:** no analytics, no cookies, no local storage.
