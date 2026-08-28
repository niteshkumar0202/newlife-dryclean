# Custom domain SEO update

Primary URL: https://www.newlifedryclean.com

Updated:
- SITE_URL fallback
- metadataBase (via SITE_URL)
- canonical URL resolution
- Open Graph URL resolution
- sitemap URLs
- robots sitemap and host
- structured-data URLs using SITE_URL

Vercel:
- www.newlifedryclean.com -> Production
- newlifedryclean.com -> 308 redirect to www

If NEXT_PUBLIC_SITE_URL exists in Vercel Environment Variables, set it to:
https://www.newlifedryclean.com
