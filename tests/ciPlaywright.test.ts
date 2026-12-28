// The two e2e jobs of the CI run in the official image of Playwright (.github/workflows/ci.yml): the browsers and their system
// packages are in the image, so a job downloads and installs nothing (on 2026-11-18 the `apt` of `playwright install --with-deps`
// timed out in every e2e job). The image carries the browsers of one exact version of Playwright, and the tests use the Playwright
// of package-lock.json: when the two differ, the tests look for browsers that are not there. These tests keep them together.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_PARTS } from '../scripts/ci-plan.mjs';

const root = join(import.meta.dirname, '..');
const ci = readFileSync(join(root, '.github/workflows/ci.yml'), 'utf8');
const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8')) as {
  packages: Record<string, { version: string }>;
};
const playwright = lock.packages['node_modules/playwright'].version;
const playwrightTest = lock.packages['node_modules/@playwright/test'].version;
const images = [...ci.matchAll(/^\s+image:\s*(mcr\.microsoft\.com\/playwright:\S+)\s*$/gm)].map((match) => match[1]);
// The workflow without its comments, and the text of every job by its name: a job starts at its key (two spaces) and goes to the next.
const steps = ci.replace(/^\s*#.*$/gm, '');
const jobs = new Map<string, string>();
for (const part of steps.split(/\n(?=  [a-z][\w-]*:\s*\n)/)) {
  const key = /^\s*([a-z][\w-]*):/.exec(part)?.[1];
  if (key) jobs.set(key, part);
}

describe('the Playwright image of the CI', () => {
  it('the library and the site e2e jobs both run in it', () => {
    expect(images).toHaveLength(2);
  });

  it('its tag is the version of Playwright in package-lock.json, on Ubuntu 24.04 (noble)', () => {
    for (const image of images) expect(image).toBe(`mcr.microsoft.com/playwright:v${playwright}-noble`);
  });

  it('Playwright and @playwright/test are one version', () => {
    expect(playwrightTest).toBe(playwright);
  });

  it('the jobs install no browsers and no system packages themselves', () => {
    // The comments of the file explain why; only the steps count.
    expect(steps).not.toMatch(/playwright install/);
    expect(steps).not.toMatch(/apt-get|apt install/);
  });

  it('the steps that run Playwright set HOME=/root, or Firefox does not start in a container job', () => {
    expect(steps.match(/^\s+HOME:\s*\/root\s*$/gm) ?? []).toHaveLength(2);
  });

  it('the host of every job is the pinned Ubuntu 24.04 runner, not a moving label', () => {
    const hosts = [...ci.matchAll(/^\s+runs-on:\s*(\S+)\s*$/gm)].map((match) => match[1]);
    expect(hosts).toHaveLength(5);
    for (const host of hosts) expect(host).toBe('ubuntu-24.04');
  });
});

// The two e2e jobs run once for every engine, at the same time, so a run takes the time of one part and not of all of them
// (2026-11-19: 16 and 26 minutes one after the other, about a third of that apart). Firefox and WebKit are the slowest engines, so
// both jobs cut them in two parts (`--shard`): the site since 2026-11-19, the library since 2026-11-20, when its jobs took 13, 19
// and more than 25 minutes for a while and Firefox was stopped by the limit; its Firefox is in three parts since 2026-12-12.
// Chromium of the site has the most tests (some widths run in it only): in two parts since 2026-12-16, when it took 24 of its 25.
// Firefox and WebKit of the site are in three since the same day: their first part took up to 20 and 23 minutes. They were in four
// from 2026-12-24 to 2026-12-26, when the pages of the site got fewer loads and the library took the two jobs.
describe('the e2e jobs of the CI go by engine', () => {
  const configured = (file: string) => [...readFileSync(join(root, file), 'utf8').matchAll(/name:\s*'(\w+)'/g)].map((match) => match[1]);
  // One `{ engine, shard }` line per part in the `include:` of the matrix of a job.
  const partsOf = (job: string) =>
    [...(jobs.get(job) ?? '').matchAll(/^\s+-\s*\{\s*engine:\s*(\w+),\s*shard:\s*(\d+)\/(\d+)\s*\}\s*$/gm)].map((match) => ({ engine: match[1], part: Number(match[2]), parts: Number(match[3]) }));
  const library = partsOf('e2e-library');
  // The parts of the site come from the plan of the run (tests/ciPlan.test.ts), which cuts the list for a change of texts only.
  const site = SITE_PARTS.map(({ engine, shard }) => ({ engine, part: Number(shard.split('/')[0]), parts: Number(shard.split('/')[1]) }));
  const enginesOf = (entries: { engine: string }[]) => [...new Set(entries.map((entry) => entry.engine))];

  it('both e2e jobs have a list of parts', () => {
    expect(jobs.has('e2e-library')).toBe(true);
    expect(jobs.has('e2e-site')).toBe(true);
    expect(library.length).toBeGreaterThan(0);
    expect(site.length).toBeGreaterThan(0);
  });

  it('the matrices list every project of the Playwright config of their job, so no engine is left out of the CI', () => {
    expect(enginesOf(library)).toEqual(configured('playwright.config.ts'));
    expect(enginesOf(site)).toEqual(configured('docs/playwright.config.ts'));
  });

  it.each([
    ['the library', library],
    ['the site', site]
  ])('the parts of each engine of %s are complete: 1 to n of n, each once (a missing part leaves tests out of the run)', (_name, entries) => {
    for (const engine of enginesOf(entries)) {
      const mine = entries.filter((entry) => entry.engine === engine);
      const parts = mine[0].parts;
      expect(
        mine.every((entry) => entry.parts === parts),
        `${engine}: one number of parts`
      ).toBe(true);
      expect(mine.map((entry) => entry.part).sort(), `${engine}: the parts`).toEqual(Array.from({ length: parts }, (_, index) => index + 1));
    }
  });

  it.each([
    ['the library', library],
    ['the site', site]
  ])('Firefox and WebKit of %s are cut in parts', (_name, entries) => {
    const partsOfEngine = (engine: string) => entries.find((entry) => entry.engine === engine)?.parts;
    expect(partsOfEngine('firefox')).toBeGreaterThan(1);
    expect(partsOfEngine('webkit')).toBeGreaterThan(1);
  });

  it('Chromium of the site is cut in parts too: some widths of the pages run in it only', () => {
    expect(site.find((entry) => entry.engine === 'chromium')?.parts).toBeGreaterThan(1);
  });

  it.each(['firefox', 'webkit'])('%s of the site is cut in three parts at least: the first of two came near the time limit', (engine) => {
    expect(site.find((entry) => entry.engine === engine)?.parts).toBeGreaterThan(2);
  });

  it('each job gives its engine and its part to Playwright, and a failed job keeps its report under its own name', () => {
    // One run for the library and two for the site (below).
    expect(steps.match(/--project=\$\{\{ matrix\.engine \}\}/g) ?? []).toHaveLength(3);
    expect(steps.match(/--shard=\$\{\{ matrix\.shard \}\}/g) ?? []).toHaveLength(3);
    // Two parts of one engine must not write the same artifact: the number of the job is in the name.
    expect(steps.match(/name: playwright-test-results-library-\$\{\{ matrix\.engine \}\}-\$\{\{ strategy\.job-index \}\}\s*$/gm) ?? []).toHaveLength(1);
    expect(steps.match(/name: playwright-test-results-site-\$\{\{ matrix\.engine \}\}-\$\{\{ strategy\.job-index \}\}\s*$/gm) ?? []).toHaveLength(1);
  });

  it('the site runs in two halves that leave no test out: the pages, and everything but the pages', () => {
    const runs = [...(jobs.get('e2e-site') ?? '').matchAll(/^\s+npm run test:e2e -w docs -- (.+)$/gm)].map((match) => match[1]);
    expect(runs).toHaveLength(2);
    const filters = runs.map((run) => /--(grep|grep-invert) "([^"]+)"/.exec(run)?.slice(1));
    expect(filters.map((filter) => filter?.[0])).toEqual(['grep', 'grep-invert']);
    expect(filters[0]?.[1]).toBe(filters[1]?.[1]);
    // The filter is a name that the tests have, or the first half is empty.
    expect(readFileSync(join(root, 'docs/e2e/site.spec.ts'), 'utf8')).toContain(`test.describe(\`${filters[0]?.[1]}`);
    // A red half makes the job red and does not stop the other one, and neither clears the results of the other.
    for (const run of runs) expect(run).toMatch(/ \|\| status=1$/);
    expect(jobs.get('e2e-site')).toMatch(/^\s+exit \$status$/m);
    expect(new Set(runs.map((run) => /--output (\S+)/.exec(run)?.[1])).size).toBe(2);
  });

  it('no test of the site is skipped by its engine: a skipped test counts for a part, a tag does not', () => {
    expect(readFileSync(join(root, 'docs/e2e/site.spec.ts'), 'utf8')).not.toMatch(/test\.skip\(/);
  });

  it.each(['playwright.config.ts', 'docs/playwright.config.ts'])('a test that passes only when it is run again makes the CI red: %s', (file) => {
    expect(readFileSync(join(root, file), 'utf8')).toMatch(/^\s+failOnFlakyTests: !!process\.env\.CI,$/m);
    // Nor does a job switch it off or repeat more.
    expect(steps).not.toMatch(/--retries|--fail-on-flaky-tests|continue-on-error/);
  });

  it('the name of each job shows its engine and its part', () => {
    expect(jobs.get('e2e-library')).toMatch(/name: e2e-library \(\$\{\{ matrix\.engine \}\} \$\{\{ matrix\.shard \}\}\)/);
    expect(jobs.get('e2e-site')).toMatch(/name: e2e-site \(\$\{\{ matrix\.engine \}\} \$\{\{ matrix\.shard \}\}\)/);
  });

  it('an engine or a part that fails does not stop the others', () => {
    expect(steps.match(/fail-fast:\s*false/g) ?? []).toHaveLength(2);
  });
});

// The lowest supported browser versions are checked on GitHub too (owner, 2026-11-29; before, only on the machine that released).
// A red job makes the CI red, so the release gate stops the publication.
describe('the browser floor job of the CI', () => {
  const floor = () => jobs.get('floor') ?? '';

  it('runs the smoke on the lowest supported browser versions', () => {
    expect(floor()).toMatch(/^\s+(- )?run: npm run test:floor\s*$/m);
  });

  it('runs all three engines: the command names none', () => {
    expect(floor()).not.toMatch(/test:floor\s+--/);
  });

  it('runs on the runner itself: the script starts the Docker images of the old releases', () => {
    expect(floor()).not.toMatch(/^\s+container:/m);
  });

  it('cannot be let through when red, and only the plan of the run leaves it out', () => {
    expect(floor()).not.toMatch(/continue-on-error/);
    // The other condition is on the step that keeps the results of a failed run.
    expect([...floor().matchAll(/^\s+(?:- )?if:\s*(.+?)\s*$/gm)].map((match) => match[1])).toEqual(["needs.plan.outputs.library != 'false'", 'failure()']);
    expect(floor()).toMatch(/path: tmp\/floor\/out\//);
  });
});
