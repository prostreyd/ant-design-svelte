// What the CI has to run for a push (.github/workflows/ci.yml, job `plan`): a changed text does not need the seventeen jobs.
//
//   README, CHANGELOG, specs/, tests/    only `check` (it runs all the unit tests, lint and types; it always runs)
//   the texts of the site                `check` and the tests of the site in Chromium
//   the rest of docs/                    `check` and the tests of the site in the three engines
//   everything else                      everything: the library, dependencies, settings, .github/ and any file not named here
//
// The changes are counted from the nearest commit that has a green CI, not from the push before: a new push to a branch cancels
// the run of the one before, and its changes would be left out. A green run that was short is as good a start as a whole one,
// because it was planned from a green commit in the same way. With no such commit, or on any error, everything runs.
//
// A release always has a whole run: publish.yml calls the workflow with `full`, and scripts/release-gate.mjs does not take a short run.
//
// The decision (`planFor`, `nearestGreen`) takes no network and no git of its own, so tests/ciPlan.test.ts can walk through it.
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { changedTexts, TEXTS } from './affected/plan.mjs';

/** The parts of the e2e tests of the site: `shard` is `part/parts` for Playwright, and every part of an engine has to be here. */
export const SITE_PARTS = [
  { engine: 'chromium', shard: '1/2' },
  { engine: 'chromium', shard: '2/2' },
  { engine: 'firefox', shard: '1/3' },
  { engine: 'firefox', shard: '2/3' },
  { engine: 'firefox', shard: '3/3' },
  { engine: 'webkit', shard: '1/3' },
  { engine: 'webkit', shard: '2/3' },
  { engine: 'webkit', shard: '3/3' }
];

// From the smallest to the largest: the largest one that a changed file asks for is run.
const LEVELS = ['check', 'texts', 'site', 'full'];

/** What one changed file asks for. `onlyTexts` says whether nothing but texts differs in the file of texts. */
function levelOf(file, onlyTexts) {
  if (/^(README|CHANGELOG)\.md$/.test(file) || /^(specs|tests)\//.test(file)) return 'check';
  if (file === TEXTS && onlyTexts) return 'texts';
  // The manifest of the site holds dependencies.
  if (file.startsWith('docs/') && file !== 'docs/package.json') return 'site';
  return 'full';
}

/**
 * The jobs for these changed files. `files` is `null` when the changes are not known: everything runs.
 * `library` is for the jobs `floor` and `e2e-library`, `site` is the matrix of `e2e-site` (empty: the job is skipped).
 *
 * @param {string[] | null} files
 * @param {{ onlyTexts?: boolean }} [options]
 */
export function planFor(files, { onlyTexts = false } = {}) {
  const levels = files === null ? [LEVELS.indexOf('full')] : files.map((file) => LEVELS.indexOf(levelOf(file, onlyTexts)));
  const level = LEVELS[Math.max(0, ...levels)];
  const site = level === 'check' ? [] : level === 'texts' ? SITE_PARTS.filter((part) => part.engine === 'chromium') : SITE_PARTS;
  return { level, library: level === 'full', site };
}

/**
 * The commit to count the changes from: of the commits with a green CI, the one that is behind HEAD by the fewest commits.
 * `distance` gives that number, or `null` for a commit that is not in the history of HEAD (another branch).
 *
 * @param {string[]} green
 * @param {(sha: string) => number | null} distance
 * @returns {string | null}
 */
export function nearestGreen(green, distance) {
  let best = null;
  for (const sha of new Set(green)) {
    const behind = distance(sha);
    if (behind !== null && (best === null || behind < best.behind)) best = { sha, behind };
  }
  return best?.sha ?? null;
}

/** The lines for `$GITHUB_OUTPUT`. */
export const outputLines = (plan) => `library=${plan.library}\nsite=${JSON.stringify(plan.site)}\n`;

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });

/** How many commits HEAD has on top of `sha`; `null` when `sha` is not in its history (or not in this clone). */
function distanceInGit(sha) {
  try {
    git('merge-base', '--is-ancestor', sha, 'HEAD');
  } catch {
    return null;
  }
  return Number(git('rev-list', '--count', `${sha}..HEAD`));
}

/** The files that differ between a commit and HEAD. A renamed file counts under both names: it left a place too. */
const changedSince = (sha) => git('diff', '--name-only', '--no-renames', '-z', sha, 'HEAD').split('\0').filter(Boolean);

/**
 * The commits with a green CI. Only runs of a push: a pull request from a fork brings a workflow file of its own, and its green
 * run proves nothing about this one. `GITHUB_TOKEN` needs `actions: read`.
 */
async function greenCommits({ repository, token }) {
  const url = `https://api.github.com/repos/${repository}/actions/workflows/ci.yml/runs?status=success&event=push&per_page=100`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}: ${await response.text()}`);
  return (await response.json()).workflow_runs.map((run) => run.head_sha);
}

async function changes() {
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, GITHUB_REF_TYPE: refType, FULL: full } = process.env;
  if (full === 'true' || refType === 'tag') return { files: null, why: 'a release' };
  if (!token || !repository) throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are needed');
  const from = nearestGreen(await greenCommits({ repository, token }), distanceInGit);
  if (!from) return { files: null, why: 'no commit with a green CI in the history' };
  const files = changedSince(from);
  const onlyTexts = files.includes(TEXTS) && changedTexts(git('show', `${from}:${TEXTS}`), git('show', `HEAD:${TEXTS}`)) !== null;
  return { files, onlyTexts, why: `counted from ${from}, the nearest commit with a green CI` };
}

async function main() {
  let found;
  try {
    found = await changes();
  } catch (error) {
    // Never less than needed: what cannot be planned runs whole.
    console.log(`::warning::The changes could not be read, so everything runs: ${error.message}`);
    found = { files: null, why: 'an error' };
  }
  const plan = planFor(found.files, { onlyTexts: found.onlyTexts });
  console.log(`${plan.level} (${found.why})`);
  for (const file of found.files ?? []) console.log(`  ${levelOf(file, found.onlyTexts)}: ${file}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, outputLines(plan));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
