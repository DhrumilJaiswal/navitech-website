// NAVITECH TECHNOLOGIES - development-time static site generator.
//
//   dotnet run --project tools/NAVITECH.SiteBuilder
//
// Reads  : site.config.jsonc, src/content/services.jsonc, src/templates/*.html, src/pages/*.html
// Writes : complete static HTML pages, sitemap.xml and robots.txt into wwwroot/
// Then   : validates the output (links, ids, headings, images, business identifiers, forbidden content).
// Nothing here runs on the live server.

using System.Globalization;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using System.Xml.Linq;

var root = FindRoot(Directory.GetCurrentDirectory()) ?? FindRoot(AppContext.BaseDirectory)
    ?? throw new InvalidOperationException("Could not locate NAVITECH.StaticSite.csproj.");
var src = Path.Combine(root, "src");
var www = Path.Combine(root, "wwwroot");

var jsonOpts = new JsonDocumentOptions { CommentHandling = JsonCommentHandling.Skip, AllowTrailingCommas = true };
JsonNode Load(string path) => JsonNode.Parse(File.ReadAllText(path), null, jsonOpts)!;

var cfg = Load(Path.Combine(root, "site.config.jsonc")).AsObject();
var cards = Load(Path.Combine(src, "content", "services.jsonc")).AsArray();
var services = cards.Where(c => S(c, "type") == "service").ToList();

var today = DateOnly.FromDateTime(DateTime.Today);
var errors = new List<string>();

// ---------- computed flags ----------
bool feeVisible = B(cfg, "internship.showFee") && decimal.TryParse(S(cfg, "internship.feeINR"), NumberStyles.Number, CultureInfo.InvariantCulture, out var fee) && fee > 0;
bool cohortVisible = B(cfg, "internship.showCohortDate")
    && DateOnly.TryParseExact(S(cfg, "internship.cohortDate"), "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var cohort)
    && cohort >= today;
var detailItems = (cfg["internship"]?["details"]?.AsArray() ?? [])
    .Where(d => S(d, "value").Trim().Length > 0)
    .Select(d => (Label: S(d, "label"), Value: S(d, "value"))).ToList();
var tracks = cfg["internship"]?["tracks"]?.AsArray() ?? [];
bool canonical = B(cfg, "domain.canonicalEnabled");
string domain = S(cfg, "domain.name");

// ---------- deployment: base path + public origin ----------
// Every internal URL is written root-relative in src/ ("/about/", "/assets/...") and passed through Url() below,
// so the same sources work at a web root ("/") or under a sub-path such as a GitHub Pages project ("/navitech-website/").
string deploy = Arg("--deploy") ?? Env("NAVITECH_DEPLOY") ?? S(cfg, "deployment.active");
var profile = Get(cfg, $"deployment.profiles.{deploy}");
if (deploy.Length > 0 && profile is null) throw new InvalidOperationException($"Unknown deployment profile '{deploy}' in site.config.jsonc.");
string basePath = NormalizeBase(Arg("--base-path") ?? Env("NAVITECH_BASE_PATH") ?? S(profile, "basePath"));
string basePrefix = basePath.TrimEnd('/');                       // "" for the web root, "/navitech-website" for a sub-path
string origin = (Arg("--origin") ?? S(profile, "origin")) is { Length: > 0 } o ? o.TrimEnd('/') : $"https://{domain}";
string baseUrl = origin + basePrefix;                            // absolute site URL without trailing slash
Console.WriteLine($"Deployment '{deploy}': base path {basePath}, site URL {baseUrl}/");

var flags = new Dictionary<string, bool>
{
    ["email"] = B(cfg, "email.show") && S(cfg, "email.address").Contains('@'),
    ["canonical"] = canonical,
    ["fee"] = feeVisible,
    ["cohort"] = cohortVisible,
    ["tracks"] = tracks.Count > 0,
    ["details"] = detailItems.Count > 0 || feeVisible || cohortVisible,
    ["logoImage"] = S(cfg, "brand.logoImage").Length > 0,
};
foreach (var k in flags.Keys.ToList()) flags["no-" + k] = !flags[k];

string assetVersion = Hash(Path.Combine(www, "assets", "css", "site.css"), Path.Combine(www, "assets", "js", "main.js"));

string layout = File.ReadAllText(Path.Combine(src, "templates", "layout.html"));
string serviceTpl = File.ReadAllText(Path.Combine(src, "templates", "service.html"));
var partials = Directory.GetFiles(Path.Combine(src, "templates"), "_*.html")
    .ToDictionary(f => Path.GetFileNameWithoutExtension(f)[1..], File.ReadAllText);

// ---------- collect pages ----------
var pages = new List<(Dictionary<string, string> Page, string Body)>();

foreach (var file in Directory.GetFiles(Path.Combine(src, "pages"), "*.html").OrderBy(f => f))
{
    var text = File.ReadAllText(file);
    var m = Regex.Match(text, @"^\s*<!--page\s*(\{.*?\})\s*-->", RegexOptions.Singleline);
    if (!m.Success) { errors.Add($"{Path.GetFileName(file)}: missing <!--page {{...}} --> header"); continue; }
    var meta = JsonNode.Parse(m.Groups[1].Value, null, jsonOpts)!.AsObject();
    var page = meta.ToDictionary(kv => kv.Key, kv => kv.Value?.ToString() ?? "");
    pages.Add((page, text[m.Length..]));
}

for (int i = 0; i < services.Count; i++)
{
    var s = services[i];
    var page = new Dictionary<string, string>
    {
        ["title"] = S(s, "title"),
        ["description"] = S(s, "metaDescription"),
        ["nav"] = "services",
        ["path"] = S(s, "path"),
        ["svc.title"] = H(S(s, "title")),
        ["svc.lead"] = H(S(s, "lead")),
        ["svc.intro"] = H(S(s, "intro")),
        ["svc.icon"] = S(s, "icon"),
        ["svc.wa"] = S(s, "wa"),
        ["svc.offerings"] = string.Concat(s!["offerings"]!.AsArray().Select((o, n) => $"""
            <li class="offer-card reveal">
              <span class="offer-num" aria-hidden="true">{n + 1:00}</span>
              <h3>{H(S(o, "title"))}</h3>
              <p>{H(S(o, "text"))}</p>
            </li>
            """)),
        ["svc.approach"] = string.Concat(s["approach"]!.AsArray().Select(o => $"""
            <li class="approach-item reveal">
              <svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/images/icons.svg#i-check"></use></svg>
              <div><h3>{H(S(o, "title"))}</h3><p>{H(S(o, "text"))}</p></div>
            </li>
            """)),
        ["svc.suited"] = string.Concat(s["suited"]!.AsArray().Select(o => $"<li>{H(o!.ToString())}</li>")),
        ["svc.faqs"] = Faqs(s["faqs"]!.AsArray()),
        ["svc.note"] = S(s, "note").Length > 0
            ? $"""<div class="notice notice-warn reveal" role="note"><svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/images/icons.svg#i-info"></use></svg><p><strong>Important:</strong> {H(S(s, "note"))}</p></div>"""
            : "",
        ["svc.related"] = CardList(Enumerable.Range(1, 3).Select(k => services[(i + k) % services.Count]!), "card-grid card-grid-3"),
    };
    pages.Add((page, serviceTpl));
}

// ---------- render ----------
foreach (var (page, body) in pages)
{
    string path = page["path"];
    page.TryAdd("indexable", "true");
    page["fullTitle"] = H(page.TryGetValue("fullTitle", out var ft) && ft.Length > 0 ? ft : $"{page["title"]} | {S(cfg, "business.name")}");
    page["description"] = H(page["description"]);
    page["breadcrumb"] = Breadcrumb(page);
    page["robots"] = page["indexable"] == "true" ? "" : """<meta name="robots" content="noindex, follow">""";
    page["canonicalTag"] = canonical && page["indexable"] == "true" ? $"""<link rel="canonical" href="{baseUrl}{path}">""" : "";
    page["ogUrl"] = canonical ? $"""<meta property="og:url" content="{baseUrl}{path}">""" : "";
    page["ogImage"] = canonical ? baseUrl + "/assets/images/og-navitech.jpg" : Url("/assets/images/og-navitech.jpg");
    page["jsonld"] = JsonLd();
    page["clientConfig"] = ClientConfig();
    page.TryAdd("bodyClass", "");

    string html = layout.Replace("{{content}}", body);
    html = ApplyBasePath(Render(html, page));

    string outFile = path.EndsWith('/')
        ? Path.Combine(www, path.Trim('/').Replace('/', Path.DirectorySeparatorChar), "index.html")
        : Path.Combine(www, path.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
    Directory.CreateDirectory(Path.GetDirectoryName(outFile)!);
    File.WriteAllText(outFile, Tidy(html), new UTF8Encoding(false));
    Console.WriteLine($"  wrote {Path.GetRelativePath(root, outFile)}");
}

// ---------- sitemap + robots ----------
var ns = XNamespace.Get("http://www.sitemaps.org/schemas/sitemap/0.9");
var sitemap = new XDocument(new XDeclaration("1.0", "UTF-8", null),
    new XElement(ns + "urlset",
        pages.Where(p => p.Page["indexable"] == "true").OrderBy(p => p.Page["path"].Length).ThenBy(p => p.Page["path"])
             .Select(p => new XElement(ns + "url",
                 new XElement(ns + "loc", baseUrl + p.Page["path"]),
                 new XElement(ns + "lastmod", today.ToString("yyyy-MM-dd"))))));
using (var w = new StreamWriter(Path.Combine(www, "sitemap.xml"), false, new UTF8Encoding(false))) sitemap.Save(w);
File.WriteAllText(Path.Combine(www, "robots.txt"),
    "User-agent: *\nAllow: /\n" + (canonical ? $"\nSitemap: {baseUrl}/sitemap.xml\n" : ""), new UTF8Encoding(false));
Console.WriteLine("  wrote wwwroot/sitemap.xml, wwwroot/robots.txt");
// Lets the local preview host serve the site under the same base path (not part of the website).
Directory.CreateDirectory(Path.Combine(root, "obj"));
File.WriteAllText(Path.Combine(root, "obj", "navitech-basepath.txt"), basePath, new UTF8Encoding(false));

// ---------- validate ----------
Validate();
if (errors.Count > 0)
{
    Console.Error.WriteLine($"\n{errors.Count} problem(s) found:");
    foreach (var e in errors) Console.Error.WriteLine("  - " + e);
    return 1;
}
Console.WriteLine($"\nOK: {pages.Count} pages generated and validated (asset version {assetVersion}).");
return 0;

// =====================================================================================
string Render(string html, Dictionary<string, string> page)
{
    for (int pass = 0; pass < 8; pass++)
    {
        string before = html;
        for (int depth = 0; depth < 5 && html.Contains("{{>"); depth++)
            html = Regex.Replace(html, @"\{\{>\s*([\w-]+)\s*\}\}", m => partials.TryGetValue(m.Groups[1].Value, out var p) ? p : Fail($"unknown partial {m.Value}"));
        html = Regex.Replace(html, @"<!--if:([\w-]+)-->(.*?)<!--/if:\1-->", m =>
            flags.TryGetValue(m.Groups[1].Value, out var on) ? (on ? m.Groups[2].Value : "") : Fail($"unknown flag {m.Groups[1].Value}"),
            RegexOptions.Singleline);
        html = Regex.Replace(html, @"\{\{\s*([^{}]+?)\s*\}\}", m => Token(m.Groups[1].Value, page));
        if (html == before) break;
    }
    return html;
}

string Token(string key, Dictionary<string, string> page)
{
    if (key.StartsWith("page.") && page.TryGetValue(key[5..], out var pv)) return pv;
    if (page.TryGetValue(key, out var v)) return v;
    if (key.StartsWith("wa:")) return H(Wa(key[3..]));
    if (key.StartsWith("nav:")) return page.GetValueOrDefault("nav") == key[4..] || page.GetValueOrDefault("subnav") == key[4..] ? "aria-current=\"page\"" : "";
    if (key.StartsWith("navclass:")) return page.GetValueOrDefault("nav") == key[9..] ? "is-active" : "";
    if (key.StartsWith("asset:")) return key[6..] + "?v=" + assetVersion;
    switch (key)
    {
        case "cards:all": return CardList(cards.Select(c => c!), "card-grid");
        case "cards:services": return CardList(services.Select(c => c!), "card-grid card-grid-3");
        case "cards:programmes": return CardList(cards.Where(c => S(c, "type") == "page").Select(c => c!), "card-grid card-grid-2");
        case "menu:services": return ServicesMenu(page);
        case "menu:drawer": return DrawerServices(page);
        case "footer:services": return string.Concat(services.Select(s => $"<li><a href=\"{S(s, "path")}\">{H(S(s, "title"))}</a></li>"));
        case "intern:details": return InternDetails();
        case "intern:tracks": return string.Concat(tracks.Select(t => $"""
            <li class="value-card reveal"><svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/images/icons.svg#i-code"></use></svg><h3>{H(S(t, "title"))}</h3><p>{H(S(t, "description"))}</p></li>
            """));
        case "year": return DateTime.Today.Year.ToString(CultureInfo.InvariantCulture);
        case "today": return today.ToString("yyyy-MM-dd");
    }
    var node = Get(cfg, key);
    if (node is JsonValue) return H(node.ToString());
    return Fail($"unknown token {{{{{key}}}}} on {page.GetValueOrDefault("path")}");
}

string Fail(string msg) { errors.Add(msg); return ""; }

// ---------- central URL helper ----------
// Prefixes the deployment base path onto a site-root-relative URL ("/about/" -> "/navitech-website/about/").
// Left unchanged: absolute URLs (https:, mailto:, tel:, data:, ...), protocol-relative "//host", fragments "#x",
// queries "?x", relative paths, and URLs that already carry the base path.
string Url(string url)
{
    if (basePrefix.Length == 0 || url.Length == 0 || url[0] != '/' || url.StartsWith("//")) return url;
    if (url == basePrefix || url.StartsWith(basePrefix + "/") || url.StartsWith(basePrefix + "?") || url.StartsWith(basePrefix + "#")) return url;
    return basePrefix + url;
}

// Runs every URL-bearing attribute of a rendered page through Url(). Text, scripts' data and other attributes are untouched.
string ApplyBasePath(string html)
{
    if (basePrefix.Length == 0) return html;
    html = Regex.Replace(html, @"(\s(?:href|src|action|formaction|poster|xlink:href)="")([^""]*)("")",
        m => m.Groups[1].Value + Url(m.Groups[2].Value) + m.Groups[3].Value, RegexOptions.IgnoreCase);
    html = Regex.Replace(html, @"(\s(?:srcset|imagesrcset)="")([^""]*)("")",
        m => m.Groups[1].Value + string.Join(", ", m.Groups[2].Value.Split(',').Select(c =>
        {
            var part = c.Trim();
            int sp = part.IndexOf(' ');
            return sp < 0 ? Url(part) : Url(part[..sp]) + part[sp..];
        })) + m.Groups[3].Value, RegexOptions.IgnoreCase);
    return html;
}

string Wa(string key)
{
    var msg = S(cfg, $"whatsapp.messages.{key}");
    if (msg.Length == 0) Fail($"missing whatsapp message '{key}'");
    return $"https://wa.me/{S(cfg, "whatsapp.number")}?text={Uri.EscapeDataString(msg)}";
}

string CardList(IEnumerable<JsonNode> items, string cls) =>
    $"<ul class=\"{cls}\" role=\"list\">" + string.Concat(items.Select(c => $"""
    <li class="svc-card reveal" data-spotlight>
      <div class="svc-icon" aria-hidden="true"><svg class="icon" focusable="false"><use href="/assets/images/icons.svg#{S(c, "icon")}"></use></svg></div>
      <h3><a class="stretched" href="{S(c, "path")}">{H(S(c, "title"))}</a></h3>
      <p>{H(S(c, "short"))}</p>
      <span class="svc-more" aria-hidden="true">Explore <svg class="icon" focusable="false"><use href="/assets/images/icons.svg#i-arrow"></use></svg></span>
    </li>
    """)) + "</ul>";

string ServicesMenu(Dictionary<string, string> page) =>
    string.Concat(services.Select(s => $"""
    <li><a class="mega-link" href="{S(s, "path")}"{(page["path"] == S(s, "path") ? " aria-current=\"page\"" : "")}>
      <svg class="icon" aria-hidden="true" focusable="false"><use href="/assets/images/icons.svg#{S(s, "icon")}"></use></svg>
      <span><strong>{H(S(s, "title"))}</strong><small>{H(S(s, "menu"))}</small></span></a></li>
    """));

string DrawerServices(Dictionary<string, string> page) =>
    string.Concat(services.Select(s => $"<li><a href=\"{S(s, "path")}\"{(page["path"] == S(s, "path") ? " aria-current=\"page\"" : "")}>{H(S(s, "title"))}</a></li>"));

string Faqs(JsonArray faqs) => "<div class=\"faq-list\">" + string.Concat(faqs.Select(f => $"""
    <details class="faq reveal">
      <summary><span>{H(S(f, "q"))}</span><span class="faq-icon" aria-hidden="true"></span></summary>
      <div class="faq-body"><p>{H(S(f, "a"))}</p></div>
    </details>
    """)) + "</div>";

string InternDetails()
{
    var rows = new List<string>();
    if (cohortVisible)
        rows.Add($"""<div class="dl-row" data-hide-after="{S(cfg, "internship.cohortDate")}"><dt>Next cohort begins</dt><dd>{H(DateOnly.ParseExact(S(cfg, "internship.cohortDate"), "yyyy-MM-dd", CultureInfo.InvariantCulture).ToString("d MMMM yyyy", CultureInfo.InvariantCulture))}</dd></div>""");
    if (feeVisible)
        rows.Add($"""<div class="dl-row"><dt>Programme fee</dt><dd>&#8377;{decimal.Parse(S(cfg, "internship.feeINR"), CultureInfo.InvariantCulture).ToString("#,##0", CultureInfo.InvariantCulture)}{(S(cfg, "internship.feeNote").Length > 0 ? $" <small>{H(S(cfg, "internship.feeNote"))}</small>" : "")}</dd></div>""");
    rows.AddRange(detailItems.Select(d => $"<div class=\"dl-row\"><dt>{H(d.Label)}</dt><dd>{H(d.Value)}</dd></div>"));
    return string.Concat(rows);
}

string Breadcrumb(Dictionary<string, string> page)
{
    string path = page["path"];
    if (path == "/" || !path.EndsWith('/')) return "";
    var sb = new StringBuilder("<nav class=\"breadcrumb\" aria-label=\"Breadcrumb\"><ol><li><a href=\"/\">Home</a></li>");
    if (path.StartsWith("/services/") && path != "/services/") sb.Append("<li><a href=\"/services/\">Services</a></li>");
    sb.Append($"<li><span aria-current=\"page\">{H(page.GetValueOrDefault("crumb") is { Length: > 0 } c ? c : page["title"])}</span></li></ol></nav>");
    return sb.ToString();
}

string JsonLd()
{
    var o = new JsonObject
    {
        ["@context"] = "https://schema.org",
        ["@type"] = "ProfessionalService",
        ["name"] = S(cfg, "business.name"),
        ["slogan"] = S(cfg, "business.tagline"),
        ["description"] = "NAVITECH TECHNOLOGIES is a newly established IT services proprietorship in Gandhinagar, Gujarat, offering software, ERP, website, mobile application, cloud and IT consulting services.",
        ["telephone"] = S(cfg, "whatsapp.tel"),
        ["taxID"] = S(cfg, "business.gstin"),
        ["address"] = new JsonObject
        {
            ["@type"] = "PostalAddress",
            ["addressLocality"] = S(cfg, "business.locationCity"),
            ["addressRegion"] = S(cfg, "business.locationRegion"),
            ["addressCountry"] = "IN",
        },
        ["areaServed"] = "IN",
        ["knowsAbout"] = new JsonArray(services.Select(s => (JsonNode)JsonValue.Create(S(s, "title"))!).ToArray()),
    };
    if (canonical)
    {
        o["url"] = baseUrl + "/";
        o["logo"] = baseUrl + "/assets/brand/icon-512.png";
        o["image"] = baseUrl + "/assets/images/og-navitech.jpg";
    }
    if (flags["email"]) o["email"] = S(cfg, "email.address");
    return o.ToJsonString(new JsonSerializerOptions { Encoder = System.Text.Encodings.Web.JavaScriptEncoder.Default });
}

string ClientConfig()
{
    var o = new JsonObject
    {
        ["business"] = S(cfg, "business.name"),
        ["whatsapp"] = S(cfg, "whatsapp.number"),
    };
    return o.ToJsonString(new JsonSerializerOptions { Encoder = System.Text.Encodings.Web.JavaScriptEncoder.Default });
}

void Validate()
{
    var htmlFiles = Directory.GetFiles(www, "*.html", SearchOption.AllDirectories);
    var iconIds = Regex.Matches(File.ReadAllText(Path.Combine(www, "assets", "images", "icons.svg")), "<symbol[^>]*id=\"([^\"]+)\"")
        .Select(m => m.Groups[1].Value).ToHashSet();
    string gstin = S(cfg, "business.gstin"), udyam = S(cfg, "business.udyam"), wa = S(cfg, "whatsapp.number");
    string pan = gstin.Substring(2, 10);

    string[] forbidden = ["C-140", "Meghdoot", "careernest", "4500", "4,500", "stipend", "hexacore", "lorem ipsum",
        "guaranteed placement", "guaranteed certificate", "buy certificate", "instant joining letter", "{{", "<!--if:", "<!--/if:"];

    foreach (var f in htmlFiles)
    {
        string rel = Path.GetRelativePath(www, f).Replace('\\', '/');
        string html = File.ReadAllText(f);
        string text = Regex.Replace(WebUtility.HtmlDecode(html), @"\?v=[0-9a-f]+", "");

        foreach (var bad in forbidden)
            if (text.Contains(bad, StringComparison.OrdinalIgnoreCase)) errors.Add($"{rel}: forbidden content '{bad}'");
        if (Regex.IsMatch(text, $"(?<!24){pan}")) errors.Add($"{rel}: standalone PAN found");
        foreach (Match m in Regex.Matches(text, @"\b\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z[0-9A-Z]\b"))
            if (m.Value != gstin) errors.Add($"{rel}: unexpected GSTIN '{m.Value}'");
        foreach (Match m in Regex.Matches(text, @"UDYAM-[A-Z]{2}-\d{2}-\d+"))
            if (m.Value != udyam) errors.Add($"{rel}: unexpected Udyam number '{m.Value}'");
        foreach (Match m in Regex.Matches(html, @"https://wa\.me/[^""'?\s]*"))
            if (m.Value != $"https://wa.me/{wa}") errors.Add($"{rel}: unexpected WhatsApp link '{m.Value}'");
        foreach (Match m in Regex.Matches(html, @"https?://(?:api\.)?whatsapp\.com[^""]*"))
            errors.Add($"{rel}: use wa.me only ('{m.Value}')");

        int h1 = Regex.Matches(html, @"<h1[\s>]").Count;
        if (h1 != 1) errors.Add($"{rel}: expected exactly one <h1>, found {h1}");

        var ids = Regex.Matches(html, @"\sid=""([^""]+)""").Select(m => m.Groups[1].Value).ToList();
        foreach (var dup in ids.GroupBy(x => x).Where(g => g.Count() > 1)) errors.Add($"{rel}: duplicate id '{dup.Key}'");
        var idSet = ids.ToHashSet();

        foreach (Match m in Regex.Matches(html, @"<img\b[^>]*>"))
        {
            var tag = m.Value;
            if (!Regex.IsMatch(tag, @"\salt=""")) errors.Add($"{rel}: <img> without alt");
            if (!Regex.IsMatch(tag, @"\swidth=""\d+""") || !Regex.IsMatch(tag, @"\sheight=""\d+""")) errors.Add($"{rel}: <img> without width/height");
        }

        foreach (Match m in Regex.Matches(html, @"aria-(?:controls|labelledby|describedby)=""([^""]+)"""))
            foreach (var id in m.Groups[1].Value.Split(' ', StringSplitOptions.RemoveEmptyEntries))
                if (!idSet.Contains(id)) errors.Add($"{rel}: ARIA reference to missing id '{id}'");

        foreach (Match m in Regex.Matches(html, @"\s(?:href|src)=""([^""]+)"""))
        {
            string url = WebUtility.HtmlDecode(m.Groups[1].Value);
            if (Regex.IsMatch(url, @"^(https?:|mailto:|tel:|data:)")) continue;
            if (url.StartsWith('#'))
            {
                if (url.Length > 1 && !idSet.Contains(url[1..])) errors.Add($"{rel}: in-page link to missing id '{url}'");
                continue;
            }
            if (!url.StartsWith('/') || url.StartsWith("//")) { errors.Add($"{rel}: use root-relative URLs ('{url}')"); continue; }
            if (basePrefix.Length > 0)
            {
                if (url != basePrefix && !url.StartsWith(basePrefix + "/")) { errors.Add($"{rel}: URL without base path {basePath} ('{url}')"); continue; }
                url = url == basePrefix ? "/" : url[basePrefix.Length..];
            }
            string frag = url.Contains('#') ? url[(url.IndexOf('#') + 1)..] : "";
            string clean = url.Split('#', '?')[0];
            string target = clean.EndsWith('/')
                ? Path.Combine(www, clean.Trim('/').Replace('/', Path.DirectorySeparatorChar), "index.html")
                : Path.Combine(www, clean.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
            if (!File.Exists(target)) { errors.Add($"{rel}: broken link '{url}'"); continue; }
            if (clean.EndsWith("icons.svg") && frag.Length > 0 && !iconIds.Contains(frag)) errors.Add($"{rel}: missing icon '#{frag}'");
        }
    }

    // CSS and JS are served as-is, so they must not contain site-root URLs that would skip the base path.
    foreach (var f in Directory.GetFiles(Path.Combine(www, "assets"), "*.*", SearchOption.AllDirectories).Where(f => f.EndsWith(".css") || f.EndsWith(".js")))
        foreach (Match m in Regex.Matches(File.ReadAllText(f), @"url\(\s*['""]?/(?!/)[^)]*\)|['""`]/(?:assets|about|services|contact|internships|recruitment)\b[^'""`]*"))
            errors.Add($"{Path.GetRelativePath(www, f)}: site-root URL '{m.Value}' bypasses the base path");

    try { XDocument.Load(Path.Combine(www, "sitemap.xml")); } catch (Exception ex) { errors.Add("sitemap.xml is not valid XML: " + ex.Message); }
}

// ---------- helpers ----------
static string? FindRoot(string start)
{
    for (var d = new DirectoryInfo(start); d != null; d = d.Parent)
        if (File.Exists(Path.Combine(d.FullName, "NAVITECH.StaticSite.csproj"))) return d.FullName;
    return null;
}

static JsonNode? Get(JsonNode? node, string path)
{
    foreach (var part in path.Split('.'))
    {
        if (node is not JsonObject o || !o.TryGetPropertyValue(part, out node)) return null;
    }
    return node;
}

static string S(JsonNode? node, string path) => Get(node, path) is JsonValue v ? v.ToString() : "";
static bool B(JsonNode? node, string path) => Get(node, path) is JsonValue v && v.TryGetValue<bool>(out var b) && b;
static string H(string s) => WebUtility.HtmlEncode(s);

string? Arg(string name)
{
    int i = Array.IndexOf(args, name);
    return i >= 0 && i + 1 < args.Length && args[i + 1].Length > 0 ? args[i + 1] : null;
}

static string? Env(string name) => Environment.GetEnvironmentVariable(name) is { Length: > 0 } v ? v : null;

// "", "/", "navitech-website", "/navitech-website" and "/navitech-website/" -> "/" or "/navitech-website/".
static string NormalizeBase(string p)
{
    p = p.Trim().Trim('/');
    if (p.Length == 0) return "/";
    if (!Regex.IsMatch(p, @"^[A-Za-z0-9._~-]+(?:/[A-Za-z0-9._~-]+)*$")) throw new InvalidOperationException($"Invalid base path '{p}'.");
    return "/" + p + "/";
}

static string Hash(params string[] files)
{
    using var sha = SHA256.Create();
    var all = files.Where(File.Exists).SelectMany(File.ReadAllBytes).ToArray();
    return Convert.ToHexString(sha.ComputeHash(all))[..10].ToLowerInvariant();
}

static string Tidy(string html) =>
    Regex.Replace(Regex.Replace(html, @"[ \t]+\r?\n", "\n"), @"\n{3,}", "\n\n").Trim() + "\n";
