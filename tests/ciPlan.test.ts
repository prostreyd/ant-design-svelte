// What the CI runs for a push (scripts/ci-plan.mjs, job `plan` of .github/workflows/ci.yml). A mistake here leaves tests out of a run and
// the run stays green, so every kind of file and both traps are written down: a run that a newer push cancelled, and a release.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nearestGreen, outputLines, planFor, SITE_PARTS } from '../scripts/ci-plan.mjs';

const TEXTS = 'docs/src/docs/i18n/strings.ts';
const chromium = [
  { engine: 'chromium', shard: '1/2' },
  { engine: 'chromium', shard: '2/2' }
];

describe('what a changed file asks for', () => {
  it.each(['README.md', 'CHANGELOG.md', 'specs/form.md', 'specs/three-views/form/record.json', 'tests/Form.test.ts'])('%s: only the fast checks', (file) => {
    expect(planFor([file])).toEqual({ level: 'check', library: false, site: [] });
  });

  it('the texts of the site: the site in Chromium', () => {
    expect(planFor([TEXTS], { onlyTexts: true })).toEqual({ level: 'texts', library: false, site: chromium });
  });

  it('the file of texts with something else than a text changed: the whole site', () => {
    expect(planFor([TEXTS], { onlyTexts: false })).toEqual({ level: 'site', library: false, site: SITE_PARTS });
  });

  it.each(['docs/src/docs/i18n/index.ts', 'docs/src/docs/styles/site.css', 'docs/e2e/site.spec.ts', 'docs/playwright.config.ts', 'docs/static/robots.txt'])(
    '%s: the whole site',
    (file) => {
      expect(planFor([file])).toEqual({ level: 'site', library: false, site: SITE_PARTS });
    }
  );

  it.each([
    'src/lib/Button/Button.svelte',
    'src/lib/Button/README.md',
    'src/lib/tokens.css',
    'e2e/button.spec.ts',
    'package.json',
    'package-lock.json',
    'docs/package.json',
    'vitest.config.ts',
    'playwright.config.ts',
    '.github/workflows/ci.yml',
    'scripts/ci-plan.mjs',
    'a-file-nobody-knows.txt',
    'other/README.md'
  ])('%s: everything', (file) => {
    expect(planFor([file])).toEqual({ level: 'full', library: true, site: SITE_PARTS });
  });
});

describe('several changed files', () => {
  it('the largest need wins, wherever it stands in the list', () => {
    expect(planFor(['README.md', TEXTS], { onlyTexts: true }).level).toBe('texts');
    expect(planFor([TEXTS, 'docs/src/app.html', 'CHANGELOG.md'], { onlyTexts: true }).level).toBe('site');
    expect(planFor(['src/lib/index.ts', 'CHANGELOG.md', TEXTS], { onlyTexts: true }).level).toBe('full');
    expect(planFor(['CHANGELOG.md', TEXTS, 'src/lib/index.ts'], { onlyTexts: true }).level).toBe('full');
  });

  it('changes that are not known: everything', () => {
    expect(planFor(null)).toEqual({ level: 'full', library: true, site: SITE_PARTS });
  });

  it('no change since a green commit (the same commit pushed to main after its branch): only the fast checks', () => {
    expect(planFor([])).toEqual({ level: 'check', library: false, site: [] });
  });
});

describe('the commit that the changes are counted from', () => {
  // The history of HEAD, the newest first, and what each commit changed.
  const history = [
    { sha: 'text', files: ['README.md'] },
    { sha: 'button', files: ['src/lib/Button/Button.svelte'] },
    { sha: 'green', files: [] },
    { sha: 'older', files: [] }
  ];
  const distance = (sha: string) => {
    const index = history.findIndex((commit) => commit.sha === sha);
    return index < 0 ? null : index;
  };

  it('a text pushed after a library change whose run was cancelled runs everything', () => {
    // `button` has no green run: the push of `text` cancelled it.
    const from = nearestGreen(['green', 'older'], distance);
    expect(from).toBe('green');
    const files = history.slice(0, distance(from as string) as number).flatMap((commit) => commit.files);
    expect(planFor(files).level).toBe('full');
  });

  it('is the nearest one, whatever the order of the runs', () => {
    expect(nearestGreen(['older', 'button', 'green'], distance)).toBe('button');
    expect(nearestGreen(['button', 'green', 'older'], distance)).toBe('button');
  });

  it('is never a commit of another branch', () => {
    expect(nearestGreen(['elsewhere', 'older'], distance)).toBe('older');
    expect(nearestGreen(['elsewhere'], distance)).toBeNull();
    expect(nearestGreen([], distance)).toBeNull();
  });
});

describe('what the plan hands to the jobs', () => {
  it('writes the two outputs that ci.yml reads', () => {
    expect(outputLines(planFor(['README.md']))).toBe('library=false\nsite=[]\n');
    expect(outputLines(planFor([TEXTS], { onlyTexts: true }))).toBe('library=false\nsite=[{"engine":"chromium","shard":"1/2"},{"engine":"chromium","shard":"2/2"}]\n');
    expect(outputLines(planFor(null))).toBe(`library=true\nsite=${JSON.stringify(SITE_PARTS)}\n`);
  });
});

describe('ci.yml follows the plan', () => {
  const ci = readFileSync(join(import.meta.dirname, '../.github/workflows/ci.yml'), 'utf8').replace(/^\s*#.*$/gm, '');
  /** The text of one job: from its key to the next one. */
  const job = (name: string) =>
    ci
      .split(/\n(?= {2}[a-z][\w-]*:\s*\n)/)
      .find((part) => part.startsWith(`  ${name}:`)) ?? '';

  it('the plan has the whole history, may read the runs, and hands on both outputs', () => {
    expect(job('plan')).toMatch(/^ +fetch-depth: 0$/m);
    expect(job('plan')).toMatch(/^ +actions: read/m);
    expect(job('plan')).toMatch(/run: node scripts\/ci-plan\.mjs$/m);
    expect(job('plan')).toContain('library: ${{ steps.plan.outputs.library }}');
    expect(job('plan')).toContain('site: ${{ steps.plan.outputs.site }}');
    // Nothing may skip it or let it through: a job that needs a skipped one is skipped too.
    expect(job('plan')).not.toMatch(/^ +(- )?if:|continue-on-error/m);
  });

  it('a call from another workflow (a release) is whole unless it says otherwise', () => {
    expect(ci).toMatch(/^ {2}workflow_call:\n {4}inputs:\n {6}full:\n(?: {8}.*\n)*? {8}default: true$/m);
    expect(job('plan')).toContain('FULL: ${{ inputs.full }}');
  });

  it('the fast checks wait for nothing and always run', () => {
    expect(job('check')).toContain('npm run test:coverage');
    expect(job('check')).not.toMatch(/^ +(needs|if):/m);
  });

  it.each(['floor', 'e2e-library'])('%s is left out only when the plan says so', (name) => {
    expect(job(name)).toMatch(/^ {4}needs: plan$/m);
    expect(job(name)).toMatch(/^ {4}if: needs\.plan\.outputs\.library != 'false'$/m);
  });

  it('the site takes its parts from the plan and is left out only when it has none', () => {
    expect(job('e2e-site')).toMatch(/^ {4}needs: plan$/m);
    expect(job('e2e-site')).toMatch(/^ {4}if: needs\.plan\.outputs\.site != '\[\]'$/m);
    expect(job('e2e-site')).toMatch(/^ +include: \$\{\{ fromJSON\(needs\.plan\.outputs\.site\) \}\}$/m);
  });
});
