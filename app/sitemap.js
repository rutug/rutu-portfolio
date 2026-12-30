import { SITE_URL } from "./constants";

export default function sitemap() {
  return ["", "/about", "/work"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
