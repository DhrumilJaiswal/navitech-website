// NAVITECH TECHNOLOGIES - local preview host ONLY.
//
// The deployed website is the static content of wwwroot/ (uploaded to Hostinger public_html).
// This file just serves those files locally so they can be previewed and tested.
// There is no database, API, authentication or server-side business logic.

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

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
