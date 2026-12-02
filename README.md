# NAVITECH TECHNOLOGIES — Static Corporate Website (.NET)

A premium dark-enterprise corporate website for **NAVITECH TECHNOLOGIES** (Sole Proprietorship, Gandhinagar, Gujarat).

* **What gets deployed:** plain static files only, meaning HTML, CSS, vanilla JavaScript (ES module), SVG and PNG, all under `wwwroot/`.
* **What .NET is used for:** a .NET 9 project (`NAVITECH.StaticSite.csproj`, `Microsoft.NET.Sdk.Web`) that previews the site locally with ASP.NET Core static-file middleware. A small development-time generator (`tools/NAVITECH.SiteBuilder`) writes the complete HTML pages from templates and one central config file, then validates them.
* **No server code:** there is no database, API, login or admin panel, and no .NET runtime is needed on the live server.

> **Why static?** Hostinger *Web/Cloud shared hosting* does not run the ASP.NET Core runtime. Hostinger only supports ASP.NET Core on **VPS** plans. Uploading the static contents of `wwwroot/` to `public_html` therefore works on shared hosting with no runtime at all. If server-side .NET features are ever needed (form submission to a server, database, admin panel, APIs), that requires a compatible **.NET VPS** or a separate external backend. Do not add such a dependency to this static version.

---

## Quick publish (3 steps)

The live website is 100% static: HTML, CSS, one JavaScript file and images. It has no server code, database or
external scripts, and the enquiry form opens WhatsApp. .NET is only needed on your PC to build it.

1. **Build:** double-click `PUBLISH.cmd`. It generates and validates every page, publishes, packages and checks that
   the package is fully static. The result is in `dist\github-pages\`.
2. **Upload:** in https://github.com/DhrumiJaiswal/navitech-website, delete the old files. Then use **Add file → Upload files**
   to upload the **contents** of `dist\github-pages\`, including `.nojekyll`, and commit.
   You can skip this step with `PUBLISH.cmd -Push`, which commits and pushes for you using your own git login.
3. **Check:** after about a minute, open https://dhrumijaiswal.github.io/navitech-website/ and press Ctrl+F5.

Other targets: `PUBLISH.cmd -Target domain` builds for GitHub Pages on navitechtechnologies.in and adds `CNAME`.
`PUBLISH.cmd -Target hostinger` builds `dist\public_html\` for Hostinger. GitHub Pages only needs **Settings → Pages →
Deploy from a branch → main / (root)** to be set once. Details are in sections 4 and 4b.

## 1. Prerequisites

| Tool | Version |
|---|---|
| .NET SDK | **9.0.x** (the projects target `net9.0`; built and tested with SDK 9.0.307) |
| OS | Windows, macOS or Linux (the two optional helper scripts use Windows PowerShell) |
| Node.js | **Not required.** No Node toolchain is used. |

Check with `dotnet --list-sdks`.

**Moving to .NET 10 later (optional):** install the .NET 10 SDK, then either change the default `NavitechTargetFramework` in both `.csproj` files to `net10.0`, or pass it per command:

```bash
dotnet build NAVITECH.sln -c Release -p:NavitechTargetFramework=net10.0
```

In Windows PowerShell 5.1, quote the switch: `"-p:NavitechTargetFramework=net10.0"`. The deployed website is static HTML, so the .NET version only affects local preview and generation, never the live site.

---

## 2. Project structure

```
NAVITECH.sln                    solution (open this in Visual Studio)
NAVITECH.StaticSite.csproj      .NET 9 web project (local preview / build validation only)
Program.cs                      UseDefaultFiles + UseStaticFiles + static 404 page, nothing else
Properties/launchSettings.json  local URL http://localhost:5080
site.config.jsonc               <- ALL editable business values (WhatsApp, GSTIN, Udyam, email, domain, internship)
src/
  content/services.jsonc        service cards, dropdown and the 6 service detail pages
  templates/layout.html         <head>, SEO and Open Graph tags, JSON-LD
  templates/_header.html        sticky nav, Services dropdown, mobile drawer
  templates/_footer.html        footer, WhatsApp button, back-to-top
  templates/_*.html             shared partials (process timeline, registration cards, legal draft banner)
  templates/service.html        template for the service detail pages
  pages/*.html                  page bodies (home, about, services, internships, recruitment, contact, legal, 404)
tools/NAVITECH.SiteBuilder/     generator + validator (dev-time only, never deployed)
scripts/package-static.ps1      copies wwwroot to dist/public_html and creates a zip for upload
scripts/make-raster-images.ps1  regenerates favicon PNGs and the Open Graph image
wwwroot/                        <- THE WEBSITE (deploy exactly this folder's contents)
  index.html, 404.html, robots.txt, sitemap.xml, .htaccess
  about/ services/ services/<6 services>/ internships/ recruitment/ contact/
  privacy-policy/ terms/ disclaimer/          (each contains index.html)
  assets/css/site.css   assets/js/main.js   assets/images/   assets/brand/
```

The generated HTML in `wwwroot/` is committed and complete. The host never renders templates at runtime.

---

## 3. Build, generate and preview

The root folder holds both `NAVITECH.sln` and `NAVITECH.StaticSite.csproj`, so CLI commands must name the file:

```bash
dotnet restore NAVITECH.sln
dotnet build NAVITECH.sln -c Release
dotnet run --project NAVITECH.StaticSite.csproj
```

Then open **<http://localhost:5080>**.

**Visual Studio:** open `NAVITECH.sln`. It contains the preview site (`NAVITECH.StaticSite`, the startup project) and the generator (under the `tools` solution folder). Press F5 or Ctrl+F5 to start the preview. To regenerate pages from Visual Studio, right-click `NAVITECH.SiteBuilder` → **Debug → Start Without Debugging**.

After editing `site.config.jsonc`, `src/content/services.jsonc` or anything in `src/`, regenerate the HTML:

```bash
dotnet run --project tools/NAVITECH.SiteBuilder
```

You can also regenerate as part of the build:

```bash
dotnet build NAVITECH.StaticSite.csproj -c Release -p:GenerateSite=true
```

The generator **validates every page** and exits with an error if it finds any of the following:

* a broken internal link, missing file or missing icon;
* a duplicate `id` or broken ARIA reference;
* a page without exactly one `<h1>`, or an `<img>` without `alt`, `width` or `height`;
* a GSTIN, Udyam number or WhatsApp link that differs from the configured value;
* forbidden content, such as the residential street address, the CareerNest mailbox, the reference internship fee, "stipend", "guaranteed certificate", a standalone PAN, or leftover template tokens;
* an invalid `sitemap.xml`.

Edit CSS and JS directly in `wwwroot/assets/`. Re-run the generator afterwards so the `?v=` cache-busting hash updates.

---

## 4. Deploying to Hostinger shared hosting

**Upload folder:** the **contents** of `wwwroot/` go into **`public_html/`**. `index.html` must end up directly inside `public_html` (not in `public_html/wwwroot/`).

### Option A: File Manager (simplest)

1. Run `powershell -ExecutionPolicy Bypass -File scripts/package-static.ps1`. This creates `dist/navitech-public_html.zip` and `dist/public_html/`.
2. In hPanel, go to **Websites → Manage → File Manager → `public_html`**.
3. Delete Hostinger's placeholder `default.php` or `index.php` if present.
4. Upload `navitech-public_html.zip`, right-click it, choose **Extract** into `public_html`, then delete the zip.
5. Confirm that `public_html/index.html`, `public_html/.htaccess` and the folders (`about/`, `services/` and so on) are present. File Manager may hide dotfiles; enable "show hidden files".

### Option B: FTP

Use the FTP account from **hPanel → Files → FTP Accounts**, connect with FileZilla, and upload everything inside `dist/public_html/` (including `.htaccess`) into `/public_html`.

### Do NOT upload

`bin/`, `obj/`, `src/`, `tools/`, `*.csproj`, `Program.cs`, `site.config.jsonc`, or any compiled `.dll`/`.exe`. Do not try to run the ASP.NET Core app on shared hosting.

### Files that must be in public_html (28 files)

```
.htaccess  404.html  index.html  robots.txt  sitemap.xml
about/index.html  contact/index.html  disclaimer/index.html  internships/index.html
privacy-policy/index.html  recruitment/index.html  terms/index.html  services/index.html
services/software-erp/index.html  services/web-development/index.html  services/mobile-apps/index.html
services/it-consulting/index.html  services/saas-cloud/index.html  services/government-it/index.html
assets/css/site.css  assets/js/main.js  assets/images/icons.svg  assets/images/og-navitech.jpg
assets/brand/navitech-logo-mark.png  assets/brand/navitech-banner.webp  assets/brand/navitech-banner.jpg
assets/brand/favicon-32.png  assets/brand/favicon-48.png  assets/brand/apple-touch-icon.png  assets/brand/icon-512.png
```

That is 30 files in total.

### `.htaccess`

The included rules do the following:

* `ErrorDocument 404 /404.html`, so there is **no SPA fallback**: missing pages return a real 404.
* turn off directory listing and block hidden files;
* add security headers, including a strict CSP (no third-party scripts are used);
* set caching: HTML is revalidated, while CSS/JS are cached long-term because the generator adds content-hash `?v=` parameters.

An **HTTPS redirect** and **HSTS** are included but commented out. Enable them only after SSL is active (see below).

---

## 4b. Free hosting on GitHub Pages (alternative to Hostinger)

The site is fully static, so GitHub Pages hosts it for free. Every internal URL goes through one base path, set in
`site.config.jsonc` → `deployment`:

| Profile | Base path | Live URL |
|---|---|---|
| `github-project` (default) | `/navitech-website/` | `https://dhrumijaiswal.github.io/navitech-website/` |
| `custom-domain` | `/` | `https://navitechtechnologies.in/` |

Pages, sitemap, canonical/og links and JSON-LD are all generated for the active profile; the generator fails the build if
any internal link misses the base path. Choose a profile per build with `-p:NavitechDeploy=custom-domain`
(or `-p:NavitechBasePath=/x/`), or `-- --deploy custom-domain` when running the generator directly.

### Project site (https://dhrumijaiswal.github.io/navitech-website/)

1. Build and package (use the x64 dotnet if the `dotnet` on PATH has no .NET 10 SDK):
   ```
   & "C:/Program Files/dotnet/dotnet.exe" publish ./NAVITECH.StaticSite.csproj -c Release -o ./publish -p:NavitechTargetFramework=net10.0 -p:GenerateSite=true
   powershell -ExecutionPolicy Bypass -File scripts/package-github-pages.ps1
   ```
   The static site is in `publish/wwwroot/`; the packager copies it to `dist/github-pages/` without the `.br`/`.gz`
   copies, `web.config` and `.htaccess`, adds `.nojekyll`, and writes **no** `CNAME` (a CNAME would redirect to the custom domain).
2. In the repository, delete the old files, then upload the **contents** of `dist/github-pages/` to the repository root
   (`index.html` must be at the root, not inside a folder). Include the hidden `.nojekyll` file.
3. **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`. Leave **Custom domain** empty.
4. Preview locally exactly as it will be served: `dotnet run` and open `http://localhost:5080/navitech-website/`.

### Own domain (https://navitechtechnologies.in/)

1. Build with `-p:NavitechDeploy=custom-domain`, then run the same packager. It now writes `CNAME` = `navitechtechnologies.in`.
2. Upload as above; in Settings > Pages, **Custom domain** shows `navitechtechnologies.in`.
3. At your domain registrar's DNS settings:
   * four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   * one `CNAME` record for `www` pointing to `dhrumijaiswal.github.io`
   * remove any old `A`/`AAAA` records for `@` that point elsewhere (e.g. parked pages).
4. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in Settings > Pages.

The Hostinger and offline packagers need the `/` build and stop with a message if `wwwroot` was generated for a sub-path.

Notes:
* GitHub Pages cannot send custom HTTP headers, so the security policy is also set with a `<meta http-equiv="Content-Security-Policy">` tag in every page (from `src/templates/layout.html`). The offline package strips that tag.
* `404.html` is used automatically for unknown URLs (under `/navitech-website/` for the project site).
* `robots.txt` is only read by search engines at a domain root, so it has no effect on the project site.

## 5. Domain, DNS and SSL

1. **Confirm the domain purchase:** `navitechtechnologies.in` must show as active in hPanel → Domains.
2. **DNS:** if the domain is registered with Hostinger, point it to the hosting plan (hPanel → Websites → Add website / Connect domain). If it is registered elsewhere, set the nameservers to Hostinger's (`ns1.dns-parking.com`, `ns2.dns-parking.com`, or whatever hPanel shows), or add the A record that hPanel displays. Propagation can take up to 24 to 48 hours.
3. **SSL:** in hPanel → Security → SSL, install the free SSL certificate for the domain (and `www`). Wait until it shows **Active**.
4. **Enable HTTPS redirect:** in `wwwroot/.htaccess`, uncomment the three `RewriteCond/RewriteRule` lines under "Force HTTPS". Optionally uncomment the www → non-www rule and the HSTS header. Re-upload `.htaccess`.
5. **Enable canonical URLs:** in `site.config.jsonc`, set `"domain": { "canonicalEnabled": true }` and regenerate. This adds `<link rel="canonical">`, `og:url`, absolute `og:image`, `url`/`logo` in JSON-LD, and the `Sitemap:` line in `robots.txt`. Re-upload the HTML files and `robots.txt`.
6. **Search engines (optional):** add the site to Google Search Console and submit `https://navitechtechnologies.in/sitemap.xml`.
7. **Browser cache:** after an update, hard-refresh (Ctrl+F5) or test in a private window. If Hostinger CDN/LiteSpeed cache is enabled, purge it in hPanel → Performance.

---

## 6. Common edits

All business values live in **`site.config.jsonc`**. After any change, run `dotnet run --project tools/NAVITECH.SiteBuilder` and re-upload the changed files.

### Change the WhatsApp number

```jsonc
"whatsapp": {
  "number": "919624482618",       // digits only, with country code: used in every https://wa.me/ link
  "display": "+91 96244 82618",   // how it is shown on the page
  "tel": "+919624482618",         // for the "Call" link
  "messages": { ... }             // prefilled message per topic (URL-encoded automatically)
}
```

### Add the NAVITECH email (once a mailbox exists)

Email is **hidden** until a NAVITECH-domain mailbox is created and tested. Do **not** use `info@careernest.online`, which belongs to a different identity.

1. In hPanel, create the mailbox (for example `info@navitechtechnologies.in`) and send/receive a test message.
2. Set:

   ```jsonc
   "email": { "show": true, "address": "info@navitechtechnologies.in" }
   ```

3. Regenerate. The email appears on the Contact page, in the footer and in the JSON-LD.

### Update internship fee, cohort date and programme details

By default **no fee, date, duration or track is published**. Turn items on only after the proprietor confirms they apply to NAVITECH's own programme.

```jsonc
"internship": {
  "showFee": true,  "feeINR": "____", "feeNote": "inclusive of GST",   // shown as a formatted ₹ amount
  "showCohortDate": true, "cohortDate": "2027-01-15",                 // yyyy-MM-dd
  "details": [ { "label": "Duration", "value": "8 weeks" }, ... ],    // empty values stay hidden
  "tracks":  [ { "title": "Web Development", "description": "..." } ] // empty list = section hidden
}
```

* A cohort date that has passed is hidden automatically, both at build time and in the visitor's browser.
* While nothing is confirmed, the page shows a "Programme details are being finalised" notice.
* Before launch, the owner should define the real tracks, duration, mode, syllabus, hours, mentor, project tasks, evaluation and refund/cancellation terms.
* The integrity rules on the page (no standalone documents, certificates only after verified completion, no guaranteed college recognition/NOC/exemption, no backdated letters) should remain.

### Logo, banner and brand images

The brand comes from the owner's banner, `assets/brand/navitech-banner.webp` (2000×1000). That file is the source and is not deployed directly from this folder. `scripts/process-brand-assets.ps1` builds every website image from it, using only Windows' built-in WebP decoder and System.Drawing (no downloads):

| Output | Use |
|---|---|
| `wwwroot/assets/brand/navitech-logo-mark.png` | The "N" ribbon mark, cut out of the banner onto a transparent background. Used in the header, drawer, footer, home "Why NAVITECH" visual and About page. |
| `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `icon-512.png` | Browser and phone icons |
| `navitech-banner.webp` + `navitech-banner.jpg` | Full banner shown on the About page (WebP with a JPEG fallback, lazy-loaded) |
| `wwwroot/assets/images/og-navitech.jpg` | 1200×630 share image for WhatsApp, LinkedIn and Facebook previews |

Re-run it after replacing the banner:

```bash
powershell -ExecutionPolicy Bypass -File scripts/process-brand-assets.ps1
```

Then regenerate the pages. The script also writes `assets/brand/logo-mark-preview.png`, which shows the cut-out on the site background so you can check the edges.

The "NAVITECH / TECHNOLOGIES" wordmark next to the mark is live HTML text styled after the banner (heavy name, widely spaced "TECHNOLOGIES", thin divider). It stays sharp at every size. The orange bar and the orange "Innovation." in the tagline also come from the banner.

**Sharper logo (recommended):** the mark is cut from a banner, so its edges are good but not perfect. If the designer can supply the original logo symbol as a transparent PNG (at least 512 px) or an SVG, save it as `wwwroot/assets/brand/navitech-logo-mark.png` (same name) and regenerate. To show a complete logo image (symbol plus wordmark) instead of the HTML wordmark, set `"brand": { "logoImage": "/assets/brand/<file>.png", "logoWidth": <px>, "logoHeight": <px> }` in `site.config.jsonc`.

**Palette** (`:root` in `site.css`): navy background `#040B1A` / `#081733`, electric blue `#1E7BFF`, cyan `#22B8F5`, orange `#FF9A1F`, text `#F5F8FC`.

### Proprietor portrait

No verified portrait was supplied, so the About page uses the logo mark and banner instead. Add a real photo only with the proprietor's consent.

---

## 7. Content and compliance rules built into the site

* Only verifiable facts are shown: GST registered, Udyam/MSME registered, Sole Proprietorship, Gandhinagar, Gujarat. GSTIN `24AZVPJ3498H1ZQ` and Udyam `UDYAM-GJ-06-0082017` come from config.
* The business is described as **newly established, with commercial operations not yet started**. There are no clients, testimonials, statistics, logos, awards or years in business.
* Only **Gandhinagar, Gujarat, India** is shown. The residential street address, PAN, Aadhaar and bank details are never published (the generator fails the build if the street address or a standalone PAN appears).
* No government emblem is used. Registration is described as identification only, with no endorsement, empanelment or tender claims.
* Forms open WhatsApp with a prefilled message. The site never claims a form was "submitted", and it does not store data.
* No cookies, analytics, local storage, third-party fonts or third-party scripts are used.
* The legal pages are **drafts marked for proprietor and legal review**.

---

## 8. Verification performed

* Generator validation passes for all 16 pages: links, IDs, headings, images, identifiers and forbidden content.
* `dotnet restore NAVITECH.sln` and `dotnet build NAVITECH.sln -c Release` succeed with 0 warnings and 0 errors on the installed .NET 9 SDK.
* All routes return 200 locally, `/about` redirects to `/about/`, unknown paths return the custom 404 with status 404, and `.htaccess` is not served.
* No horizontal overflow or clipped text on any page at 360, 390, 430, 768, 1024, 1366, 1440 and 1920 px.
* The contact form validates, focuses an error summary, preselects the topic from `?interest=`, and opens `https://wa.me/919624482618` with a correctly encoded message.
* The keyboard works for the Services dropdown (arrow keys, Escape), the mobile drawer (focus trap, Escape, inert background) and the process timeline (ARIA tabs, arrow keys).
* There are no console errors or failed requests on page load.
