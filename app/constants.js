// Every link on the site and in the resume. Change one here and it changes everywhere.
//
// After changing EMAIL, SITE_URL, LINKS.linkedin, LINKS.github or LINKS.leetcode, also run `npm run resume`
// to rebuild the resume PDF.

/** This site's public address, without a slash at the end. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rutu-portfolio-cyan.vercel.app";

export const EMAIL = "rutwekrh@gmail.com";

/** You and your profiles. Leave whatsapp or instagram as "" to hide its button. */
export const LINKS = {
  resume: "/Rutwek_Hirwe_Resume.pdf", // A file in the public folder
  whatsapp: "https://wa.me/917758827826", // wa.me/ then country code and number, digits only
  instagram: "https://www.instagram.com/__rutwek/",
  linkedin: "https://www.linkedin.com/in/rutwek-hirwe-67a3b9192/",
  github: "https://github.com/rutug",
  leetcode: "https://leetcode.com/rutwekrh/",
};

/** Companies in the Experience section. */
export const COMPANY_LINKS = {
  jadeGlobal: "https://www.linkedin.com/company/jade-global/",
  kanverse: "https://www.linkedin.com/company/kanverseai/",
  skilzen: "https://www.linkedin.com/company/skilzen/",
  qdsPro: "https://www.linkedin.com/company/qds-pro/",
};

/** Links in the project popups. */
export const PROJECT_LINKS = {
  driveCollabCode: "https://github.com/rutug/googall",
  confidentialGuardCode: "https://github.com/rutug/GuradnGovern",
  watchBridgeOriginal: "https://github.com/Irwanripansyahh/watchbridge", // Credit for the open-source project it builds on
  bullmqDemo: "https://hub.docker.com/r/ethene7887/bullmq-dashboard",
  bullmqCode: "https://github.com/rutug/bullmq-dashboard",
  portfolioDemo: `${SITE_URL}/`,
  portfolioCode: "https://github.com/rutug/rutu-portfolio",
};
