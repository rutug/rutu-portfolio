// Prints resume/resume.html to public/Rutwek_Hirwe_Resume.pdf with Google Chrome.
// Set CHROME_PATH if Chrome isn't in the default macOS location.
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const source = new URL('./resume.html', import.meta.url);
const output = fileURLToPath(new URL('../public/Rutwek_Hirwe_Resume.pdf', import.meta.url));

execFileSync(chrome, ['--headless', '--no-pdf-header-footer', `--print-to-pdf=${output}`, pathToFileURL(fileURLToPath(source)).href], { stdio: 'inherit' });
