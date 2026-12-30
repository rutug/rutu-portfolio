import { SITE_URL } from "./data/site";

export default function sitemap() {
  return ["", "/about", "/work"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
