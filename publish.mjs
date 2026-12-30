// Puts the saved (committed) site files online, where dmezures.com loads them from.
// From the dmezures-site folder in Command Prompt: node publish.mjs
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('.', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const stop = why => { console.error('Nothing was published. ' + why); process.exit(1); };
if (git('rev-parse', '--show-prefix')) stop('This folder is inside another project. Use the separate dmezures-site folder.');
if (git('branch', '--show-current') !== 'main') stop('Switch to the main branch first: git switch main');
if (git('status', '--porcelain')) stop('Some changes are not committed yet.');
git('fetch', '-q', 'origin', 'main');
if (git('rev-list', '--count', 'HEAD..origin/main') !== '0') stop('GitHub has newer changes. Get them first: git pull --ff-only');
if (git('rev-parse', 'HEAD') === git('rev-parse', 'origin/main')) { console.log('Already up to date.'); process.exit(0); }
if (git('ls-files', 'private')) stop('The private folder must never go online.');
console.log('Publishing:\n' + git('log', '--format=- %s', 'origin/main..HEAD') + '\n' + git('diff', '--stat', 'origin/main', 'HEAD'));
execFileSync('git', ['push', 'origin', 'main'], { cwd, stdio: 'inherit' });
console.log('Published. dmezures.com usually picks it up within about 10 minutes.');
