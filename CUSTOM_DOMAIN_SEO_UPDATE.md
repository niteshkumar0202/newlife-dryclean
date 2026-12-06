# Custom domain SEO update

Primary URL: https://www.newlifedryclean.com

Updated:
- SITE_URL locked to the verified production domain
- metadataBase (via SITE_URL)
- canonical URL resolution
- Open Graph URL resolution
- sitemap URLs
- robots sitemap
- structured-data URLs using SITE_URL

Vercel:
- www.newlifedryclean.com -> Production
- newlifedryclean.com -> 308 redirect to www

`SITE_URL` is intentionally fixed in source so a stale `NEXT_PUBLIC_SITE_URL`
value cannot publish canonical, sitemap, or robots URLs for the Vercel host.
