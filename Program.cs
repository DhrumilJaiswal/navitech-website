// NAVITECH TECHNOLOGIES - local preview host ONLY.
//
// The deployed website is the static content of wwwroot/ (uploaded to Hostinger public_html).
// This file just serves those files locally so they can be previewed and tested.
// There is no database, API, authentication or server-side business logic.

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Serve under the same base path the generator used (e.g. /navitech-website/ for the GitHub Pages project site),
// so local preview matches the live URLs. The generator records it in obj/navitech-basepath.txt.
var basePathFile = Path.Combine(builder.Environment.ContentRootPath, "obj", "navitech-basepath.txt");
var basePrefix = File.Exists(basePathFile) ? File.ReadAllText(basePathFile).Trim().TrimEnd('/') : "";
if (basePrefix.Length > 0)
{
    app.Use(async (ctx, next) =>
    {
        if (!ctx.Request.Path.StartsWithSegments(basePrefix)) { ctx.Response.Redirect(basePrefix + "/"); return; }
        await next();
    });
    app.UsePathBase(basePrefix);
}

// Mirror the static host: unknown paths get the static 404 page (no SPA fallback to the homepage).
app.UseStatusCodePagesWithReExecute("/404.html");

// /about/ -> /about/index.html (and /about -> 301 /about/), exactly like Apache on Hostinger.
app.UseDefaultFiles();
app.UseStaticFiles(new StaticFileOptions
{
    // Always revalidate during local preview so edits show immediately.
    OnPrepareResponse = ctx => ctx.Context.Response.Headers.CacheControl = "no-cache"
});

app.Run();
