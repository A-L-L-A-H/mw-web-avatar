import {
  BLOG_POSTS,
  RSS_DESCRIPTION,
  RSS_TITLE,
} from "@/lib/site/content/blog";

const siteOrigin = (
  process.env.APP_URL?.trim() || "https://avatar.net.id"
).replace(/\/+$/, "");

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, "&" + "quot;")
    .replace(/'/g, "'");
}

/**
 * RSS 2.0 feed for the changelog. Served at a fixed, locale-neutral path so
 * feed readers are not told to subscribe four times.
 */
export function GET(): Response {
  const items = [...BLOG_POSTS]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((post) => {
      const primary = post.title.en;
      const secondary = post.title.id;
      const excerpt = post.excerpt.en;
      const url = `${siteOrigin}/en/blog/${post.slug}`;
      const urlId = `${siteOrigin}/id/blog/${post.slug}`;
      const pubDate = new Date(`${post.date}T09:00:00Z`).toUTCString();

      return [
        "    <item>",
        `      <title>${escapeXml(primary)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(excerpt)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <atom:link href="${escapeXml(urlId)}" rel="alternate" type="text/html" hreflang="id" />`,
        `      <!-- id: ${escapeXml(secondary)} -->`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(RSS_TITLE)}</title>
    <link>${escapeXml(siteOrigin)}/en/blog</link>
    <description>${escapeXml(RSS_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(siteOrigin)}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
