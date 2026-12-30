// Fills the links from app/constants.js into resume/resume.html and prints it to the PDF in public/ with Google Chrome.
// Set CHROME_PATH if Chrome isn't in the default macOS location.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { EMAIL, LINKS, SITE_URL } from '../app/constants.js';

const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const output = fileURLToPath(new URL(`../public${LINKS.resume}`, import.meta.url));

const shortText = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const values = {
  EMAIL,
  LINKEDIN: LINKS.linkedin,
  GITHUB: LINKS.github,
  GITHUB_TEXT: shortText(LINKS.github),
  LEETCODE: LINKS.leetcode,
  LEETCODE_TEXT: shortText(LINKS.leetcode),
  SITE: `${SITE_URL}/`,
};

const html = readFileSync(new URL('./resume.html', import.meta.url), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, name) => {
  if (!values[name]) throw new Error(`resume.html uses {{${name}}}, but it is empty or missing. Check app/constants.js.`);
  return values[name];
});

const folder = mkdtempSync(join(tmpdir(), 'resume-'));
try {
  const page = join(folder, 'resume.html');
  writeFileSync(page, html);
  execFileSync(chrome, ['--headless', '--no-pdf-header-footer', `--print-to-pdf=${output}`, pathToFileURL(page).href], { stdio: 'inherit' });
} finally {
  rmSync(folder, { recursive: true, force: true });
}
