import { SITE_URL } from "./data/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/login", "/logout", "/edit", "/blog"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
