// Puts the saved (committed) dmezures-site folder online, where dmezures.com loads it from.
// From the tots-mots-app folder in Command Prompt: node dmezures-site\publish.mjs
import { execFileSync } from 'node:child_process';
const git = (args, input) => execFileSync('git', args, { encoding: 'utf8', input }).trim();
const REPO = 'https://github.com/rmhentertainment-droid/dmezures-site.git';
if (git(['status', '--porcelain', '--', ':/dmezures-site'])) console.log('Note: unsaved changes in dmezures-site are not included.');
const tree = git(['rev-parse', 'HEAD:dmezures-site']);
const live = git(['ls-remote', REPO, 'refs/heads/main']).split(/\s/)[0];
if (live) git(['fetch', '-q', REPO, 'main']);
if (live && git(['rev-parse', live + '^{tree}']) === tree) { console.log('Already up to date.'); process.exit(0); }
const commit = git(['commit-tree', tree, ...(live ? ['-p', live] : []), '-F', '-'], git(['log', '-1', '--format=%B']));
execFileSync('git', ['push', REPO, commit + ':refs/heads/main'], { stdio: 'inherit' });
console.log('Published. dmezures.com picks it up within about 10 minutes.');
