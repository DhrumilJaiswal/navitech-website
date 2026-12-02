# Builds all website brand images from the supplied banner (assets/brand/navitech-banner.webp).
# Windows PowerShell 5.1 only (uses the built-in WIC WebP decoder + System.Drawing). No downloads.
#   powershell -ExecutionPolicy Bypass -File scripts/process-brand-assets.ps1
#
# Outputs (wwwroot/assets/brand and wwwroot/assets/images):
#   navitech-logo-mark.png   transparent "N" ribbon mark cut out of the banner (header/footer/visuals)
#   favicon-32.png, favicon-48.png, apple-touch-icon.png, icon-512.png
#   navitech-banner.webp + navitech-banner.jpg (About page), og-navitech.jpg (social share 1200x630)
#
# If the original logo file (navitech-logo-mark.png with transparency) becomes available,
# drop it into wwwroot/assets/brand/navitech-logo-mark.png instead - it will be sharper.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$banner = Join-Path $root 'assets\brand\navitech-banner.webp'
$brandOut = Join-Path $root 'wwwroot\assets\brand'
$imgOut = Join-Path $root 'wwwroot\assets\images'
New-Item -ItemType Directory -Force $brandOut, $imgOut | Out-Null
if (-not (Test-Path $banner)) { throw "Banner not found: $banner" }

Add-Type -AssemblyName PresentationCore, WindowsBase, System.Drawing, System.Xaml
$refs = @(
  [System.Windows.Media.Imaging.BitmapDecoder].Assembly.Location,
  [System.Windows.Int32Rect].Assembly.Location,
  [System.Drawing.Bitmap].Assembly.Location,
  [System.Xaml.XamlType].Assembly.Location
)

Add-Type -ReferencedAssemblies $refs -TypeDefinition @'
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Windows.Media;
using System.Windows.Media.Imaging;

public static class NavitechBrand
{
    public static Bitmap LoadWebp(string path)
    {
        BitmapSource src;
        using (var fs = File.OpenRead(path))
            src = BitmapDecoder.Create(fs, BitmapCreateOptions.PreservePixelFormat, BitmapCacheOption.OnLoad).Frames[0];
        var conv = new FormatConvertedBitmap(src, PixelFormats.Bgra32, null, 0);
        int w = conv.PixelWidth, h = conv.PixelHeight, stride = w * 4;
        var px = new byte[stride * h];
        conv.CopyPixels(px, stride, 0);
        var bmp = new Bitmap(w, h, System.Drawing.Imaging.PixelFormat.Format32bppArgb);
        var data = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.WriteOnly, bmp.PixelFormat);
        Marshal.Copy(px, 0, data.Scan0, px.Length);
        bmp.UnlockBits(data);
        return bmp;
    }

    // Cut the logo mark out of the banner onto a transparent background.
    // Alpha = how much brighter a pixel is than the local navy backdrop; colours are un-blended.
    public static Bitmap CutLogo(Bitmap banner, Rectangle r, Rectangle[] masks)
    {
        var src = banner.Clone(r, System.Drawing.Imaging.PixelFormat.Format32bppArgb);
        int w = src.Width, h = src.Height;
        var data = src.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, src.PixelFormat);
        var px = new byte[data.Stride * h];
        Marshal.Copy(data.Scan0, px, 0, px.Length);

        // Backdrop colour: average of the darkest quarter of the border pixels.
        var border = new System.Collections.Generic.List<int[]>();
        for (int x = 0; x < w; x++) { border.Add(Px(px, data.Stride, x, h - 1)); border.Add(Px(px, data.Stride, x, h / 2)); }
        for (int y = 0; y < h; y++) { border.Add(Px(px, data.Stride, 0, y)); }
        border.Sort((a, b) => (a[0] + a[1] + a[2]).CompareTo(b[0] + b[1] + b[2]));
        double bb = 0, bg = 0, br = 0; int n = border.Count / 4;
        for (int i = 0; i < n; i++) { bb += border[i][0]; bg += border[i][1]; br += border[i][2]; }
        bb /= n; bg /= n; br /= n;

        for (int y = 0; y < h; y++)
        for (int x = 0; x < w; x++)
        {
            int i = y * data.Stride + x * 4;
            bool masked = false;
            foreach (var m in masks) if (m.Contains(x + r.X, y + r.Y)) { masked = true; break; }
            double b = px[i], g = px[i + 1], rr = px[i + 2];
            double diff = Math.Max(b - bb, Math.Max(g - bg, rr - br));
            double a = masked ? 0 : Math.Min(1, Math.Max(0, (diff - 42) / 85.0));
            a = a * a * (3 - 2 * a); // smoothstep for clean edges
            if (a < 0.02) { px[i] = px[i + 1] = px[i + 2] = px[i + 3] = 0; continue; }
            px[i]     = Clamp(bb + (b - bb) / a);
            px[i + 1] = Clamp(bg + (g - bg) / a);
            px[i + 2] = Clamp(br + (rr - br) / a);
            px[i + 3] = (byte)Math.Round(a * 255);
        }
        Marshal.Copy(px, 0, data.Scan0, px.Length);
        src.UnlockBits(data);
        return Trim(src, 6);
    }

    static int[] Px(byte[] px, int stride, int x, int y) { int i = y * stride + x * 4; return new[] { (int)px[i], px[i + 1], px[i + 2] }; }
    static byte Clamp(double v) { return (byte)Math.Max(0, Math.Min(255, Math.Round(v))); }

    static Bitmap Trim(Bitmap bmp, int pad)
    {
        int minX = bmp.Width, minY = bmp.Height, maxX = 0, maxY = 0;
        for (int y = 0; y < bmp.Height; y++)
        for (int x = 0; x < bmp.Width; x++)
            if (bmp.GetPixel(x, y).A > 20) { minX = Math.Min(minX, x); minY = Math.Min(minY, y); maxX = Math.Max(maxX, x); maxY = Math.Max(maxY, y); }
        int size = Math.Max(maxX - minX, maxY - minY) + 1 + pad * 2;   // square canvas, mark centred
        var outBmp = new Bitmap(size, size, System.Drawing.Imaging.PixelFormat.Format32bppArgb);
        using (var g = Graphics.FromImage(outBmp))
        {
            g.Clear(System.Drawing.Color.Transparent);
            int ox = (size - (maxX - minX + 1)) / 2, oy = (size - (maxY - minY + 1)) / 2;
            g.DrawImage(bmp, new Rectangle(ox, oy, maxX - minX + 1, maxY - minY + 1), new Rectangle(minX, minY, maxX - minX + 1, maxY - minY + 1), GraphicsUnit.Pixel);
        }
        return outBmp;
    }

    public static Bitmap Resize(Image img, int w, int h, System.Drawing.Color? bg, double inset)
    {
        var bmp = new Bitmap(w, h, System.Drawing.Imaging.PixelFormat.Format32bppArgb);
        using (var g = Graphics.FromImage(bmp))
        {
            g.Clear(bg ?? System.Drawing.Color.Transparent);
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.SmoothingMode = SmoothingMode.HighQuality;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.CompositingQuality = CompositingQuality.HighQuality;
            int iw = (int)(w * (1 - 2 * inset)), ih = (int)(h * (1 - 2 * inset));
            g.DrawImage(img, new Rectangle((w - iw) / 2, (h - ih) / 2, iw, ih));
        }
        return bmp;
    }

    // Scale to cover w x h and centre-crop.
    public static Bitmap Cover(Image img, int w, int h)
    {
        double s = Math.Max((double)w / img.Width, (double)h / img.Height);
        int sw = (int)Math.Ceiling(img.Width * s), sh = (int)Math.Ceiling(img.Height * s);
        var bmp = new Bitmap(w, h, System.Drawing.Imaging.PixelFormat.Format24bppRgb);
        using (var g = Graphics.FromImage(bmp))
        {
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.DrawImage(img, new Rectangle((w - sw) / 2, (h - sh) / 2, sw, sh));
        }
        return bmp;
    }

    public static void SaveJpeg(Image img, string path, long quality)
    {
        var codec = Array.Find(ImageCodecInfo.GetImageEncoders(), c => c.MimeType == "image/jpeg");
        var p = new EncoderParameters(1);
        p.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, quality);
        img.Save(path, codec, p);
    }
}
'@

$bannerBmp = [NavitechBrand]::LoadWebp($banner)
"Banner: $($bannerBmp.Width)x$($bannerBmp.Height)"

# Logo region in the 2000x1000 banner; masks remove the corner swoosh and the vertical divider.
$region = New-Object System.Drawing.Rectangle 300, 45, 500, 375
$masks = @(
  (New-Object System.Drawing.Rectangle 0, 0, 600, 112),
  (New-Object System.Drawing.Rectangle 796, 0, 40, 1000)
)
$mark = [NavitechBrand]::CutLogo($bannerBmp, $region, $masks)
"Logo mark cut: $($mark.Width)x$($mark.Height)"

$navy = [System.Drawing.ColorTranslator]::FromHtml('#06122A')
([NavitechBrand]::Resize($mark, 192, 192, $null, 0)).Save((Join-Path $brandOut 'navitech-logo-mark.png'), [System.Drawing.Imaging.ImageFormat]::Png)
([NavitechBrand]::Resize($mark, 32, 32, $null, 0)).Save((Join-Path $brandOut 'favicon-32.png'), [System.Drawing.Imaging.ImageFormat]::Png)
([NavitechBrand]::Resize($mark, 48, 48, $null, 0)).Save((Join-Path $brandOut 'favicon-48.png'), [System.Drawing.Imaging.ImageFormat]::Png)
([NavitechBrand]::Resize($mark, 180, 180, $navy, 0.12)).Save((Join-Path $brandOut 'apple-touch-icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
([NavitechBrand]::Resize($mark, 512, 512, $navy, 0.12)).Save((Join-Path $brandOut 'icon-512.png'), [System.Drawing.Imaging.ImageFormat]::Png)
# Preview of the cut-out on the site background, for checking edges.
([NavitechBrand]::Resize($mark, 400, 400, [System.Drawing.ColorTranslator]::FromHtml('#030711'), 0.05)).Save((Join-Path $root 'assets\brand\logo-mark-preview.png'), [System.Drawing.Imaging.ImageFormat]::Png)

# Banner for the About page: original WebP (modern browsers) + JPEG fallback.
Copy-Item $banner (Join-Path $brandOut 'navitech-banner.webp') -Force
[NavitechBrand]::SaveJpeg(([NavitechBrand]::Cover($bannerBmp, 1600, 800)), (Join-Path $brandOut 'navitech-banner.jpg'), 82)

# Social share image 1200x630.
[NavitechBrand]::SaveJpeg(([NavitechBrand]::Cover($bannerBmp, 1200, 630)), (Join-Path $imgOut 'og-navitech.jpg'), 84)

Get-ChildItem $brandOut, (Join-Path $imgOut 'og-navitech.jpg') -File | Select-Object Name, Length | Format-Table -AutoSize | Out-String
