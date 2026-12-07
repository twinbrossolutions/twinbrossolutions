# Search Console and launch

The site uses https://twinbrossolutions.com/ as its canonical domain.

1. Publish the site over HTTPS. Make the bare domain canonical; redirect HTTP and www to it at the host.
2. Add twinbrossolutions.com as a Domain property in Google Search Console.
3. Add Google's exact TXT verification record at the domain DNS provider, then verify. No verification token is available in this project; none has been invented.
4. Submit https://twinbrossolutions.com/sitemap.xml.
5. Inspect https://twinbrossolutions.com/ with URL Inspection, run the live test, and request indexing.
6. Check PageSpeed Insights on the published URL and Search Console's indexing and Core Web Vitals reports when data is available.

Implemented: descriptive metadata, canonical URLs, static crawlable company content, linked Organization / WebSite / AboutPage / Person structured data, robots.txt, XML sitemap, viewport layout, readable mobile text, 44px navigation targets, and lazy founder images.

No rankings, indexing, rich results, or AI citations are guaranteed. Hosting redirects, TLS, cache/compression headers and real-user performance must be checked on the published host. Local code checks do not establish live mobile performance.

Official references:
https://support.google.com/webmasters/answer/9008080
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
