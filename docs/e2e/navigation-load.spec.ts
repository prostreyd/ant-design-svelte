import { readFileSync } from 'node:fs';
import { test, expect, type Page } from '@playwright/test';
import { activatePreview } from './preview';

// Hold just one compiled example. The others must be free to finish.
function moduleScript(source: string) {
  const manifest = JSON.parse(readFileSync(new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url), 'utf8'));
  const entry = manifest[source];
  return `**/${entry.file}`;
}

function scriptFor(example: string) {
  return moduleScript(`src/docs/examples/${example}.svelte`);
}

test.describe('navigation resources', () => {
  for (const article of ['button', 'select']) {
    test(`${article} includes its examples without a second round of imports`, async () => {
      const manifest = JSON.parse(readFileSync(new URL('../.svelte-kit/output/client/.vite/manifest.json', import.meta.url), 'utf8'));
      const deferred = Object.keys(manifest).filter(key =>
        key.startsWith(`src/docs/examples/${article}/`) && key.endsWith('.svelte') && manifest[key].isDynamicEntry
      );
      expect(deferred).toEqual([]);
    });
  }

  test('distant previews stay searchable and accessible before scripts arrive', async ({ page, baseURL }) => {
    await page.route('**/_app/immutable/**/*.js', route => route.abort());
    await page.goto(new URL('components/form/', baseURL).href);
    const preview = page.locator('#example-model .demo-pre');
    await expect(preview.getByRole('textbox', { name: 'Username', exact: true })).toHaveCount(1);
    expect(await preview.evaluate(el => el instanceof HTMLElement && !el.closest('[inert]') && el.innerText.includes('Username'))).toBe(true);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });

  test('missing application scripts leave readable titles and no endless spinner', async ({ page, baseURL }) => {
    await page.route('**/_app/immutable/**/*.js', route => route.abort());
    await page.goto(new URL('components/table/', baseURL).href);
    const title = page.locator('.demo-title').first();
    await title.scrollIntoViewIfNeeded();
    const layer = page.locator('.demo-loading').first();
    await expect(layer.locator('.ads-spin')).toBeVisible();
    await layer.evaluate(el => el.getAnimations({ subtree: true }).forEach(animation => {
      if (animation instanceof CSSAnimation && animation.animationName.startsWith('demo-')) animation.finish();
    }));
    await expect(layer.locator('.ads-spin')).toBeHidden();
    await expect(layer.getByRole('link', { name: 'Reload page' })).toBeVisible();
    expect(await title.evaluate(el => {
      const box = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(box.left + 10, box.top + 3));
    })).toBe(true);
  });

  test('the icon gallery disables its controls and recovers after a failed import', async ({ page, baseURL }) => {
    const script = moduleScript('src/docs/components/IconGrid.svelte');
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(script, route => route.abort());
    await page.goto(new URL('components/icon/', baseURL).href);
    const input = page.locator('.gallery input[type=text]');
    const cells = page.locator('.gallery .grid li');
    await expect(cells).toHaveCount(96);
    const alert = page.getByRole('alert').filter({ hasText: 'Could not load the icon gallery' });
    await expect(alert).toBeVisible();
    await expect(input).toBeDisabled();
    await expect(page.locator('.demo-pre').first()).toHaveAttribute('data-interactive', '');
    await page.unroute(script);
    await alert.getByRole('button').click();
    await expect(cells).toHaveCount(848);
    await expect(alert).toHaveCount(0);
    await input.fill('StepBackwardOutlined');
    await expect(cells).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test('a stalled icon gallery can still become interactive when the module arrives late', async ({ page, baseURL }) => {
    await page.clock.install();
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route(moduleScript('src/docs/components/IconGrid.svelte'), async route => {
      await gate;
      await route.continue();
    });
    const input = page.locator('.gallery input[type=text]');
    const alert = page.getByRole('alert').filter({ hasText: 'Не удалось загрузить галерею иконок' });
    try {
      await page.goto(new URL('ru/components/icon/', baseURL).href, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.demo-pre').first()).toHaveAttribute('data-interactive', '');
      await expect(input).toBeDisabled();
      await page.clock.fastForward(31000);
      await expect(alert).toBeVisible();
    } finally {
      release();
    }
    await expect(input).toBeEnabled();
    await expect(alert).toHaveCount(0);
    await expect(page.locator('.gallery .grid li')).toHaveCount(848);
  });

  test('a broken preview cannot stop later previews from connecting', async ({ page, baseURL }) => {
    await page.route(scriptFor('table/04-radio'), route => route.fulfill({
      contentType: 'application/javascript',
      body: 'export default function Broken() { throw new Error("broken example"); }'
    }));
    await page.goto(new URL('components/table/', baseURL).href);
    await expect(page.locator('.demo:not(#example-radio) .demo-pre:not([data-interactive])')).toHaveCount(0);
    await expect(page.locator('#example-radio [role=alert] button')).toHaveText('Reload page');
  });

  for (const article of ['table', 'form', 'config-provider']) {
    test(`${article} unlocks every preview without scrolling`, async ({ page, baseURL }) => {
      await page.setViewportSize({ width: 390, height: 640 });
      await page.goto(new URL(`components/${article}/`, baseURL).href);
      await expect(page.locator('.demo-pre').last()).toHaveAttribute('data-interactive', '');
      await expect(page.locator('.demo-pre:not([data-interactive]), .demo-loading')).toHaveCount(0);
      expect(await page.evaluate(() => scrollY)).toBe(0);
    });
  }

  test('a slow fourth preview keeps its static content while the last preview connects', async ({ page, baseURL }) => {
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    const first = page.locator('.demo:nth-child(-n+3) .demo-pre[data-interactive]');
    let readyAtRequest = 0;
    await page.route(scriptFor('table/04-radio'), async route => {
      readyAtRequest = await first.count();
      await gate;
      await route.continue();
    });
    try {
      await page.goto(new URL('components/table/#example-semantic', baseURL).href, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#example-semantic .demo-pre')).toHaveAttribute('data-interactive', '');
      await expect(page.locator('#example-semantic .demo-loading')).toHaveCount(0);
      await expect(page.locator('#example-radio .demo-loading .ads-spin')).toBeVisible();
      await expect(page.locator('#example-radio .demo-pre')).toHaveAttribute('disabled', '');
      expect(readyAtRequest).toBe(3);
    } finally {
      release();
    }
    await expect(page.locator('#example-radio .demo-pre')).toHaveAttribute('data-interactive', '');
    await expect(page.locator('#example-radio .demo-loading')).toHaveCount(0);
  });

  test('FAQ opens without the styles of unrelated component demos', async ({ page, baseURL }) => {
    await page.goto(new URL('docs/faq/', baseURL).href);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    const sheets = await page.evaluate(() => Array.from(document.styleSheets, sheet => sheet.href));
    expect(sheets.filter(href => href && /\/(Table|DatePicker|Tree|Modal)\./.test(href))).toEqual([]);
  });

  test('passing over Playground does not start downloading the editor', async ({ page, baseURL }) => {
    await page.goto(baseURL!);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    const scripts: string[] = [];
    page.on('request', request => {
      if (request.resourceType() === 'script') scripts.push(request.url());
    });
    await page.locator('header .nav a[href$="/playground/"]').hover();
    // Wait past the router's hover debounce, then leave the link without clicking it.
    await page.waitForTimeout(300);
    await page.mouse.move(0, 0);
    expect(scripts).toEqual([]);
  });

  test('the starter runs without the compiler and full icon library', async ({ page, baseURL }) => {
    const downloads: string[] = [];
    page.on('request', request => {
      if (/\/workers\/|\/playground\/svelte-ant-design(-icons)?\.js/.test(request.url())) downloads.push(request.url());
    });
    await page.goto(new URL('playground/', baseURL).href);
    await expect(page.locator('.pl-preview .pl-foot span').first()).toHaveText('Ready');
    await expect(page.frameLocator('.pl-preview iframe').getByText('25:00')).toBeVisible();
    expect(downloads).toEqual([]);
  });

  test('leaving a slow article immediately skips its example imports', async ({ page, baseURL }) => {
    await page.goto(new URL('components/', baseURL).href);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    await page.route('**/components/table/article.bin', async route => {
      await new Promise(resolve => setTimeout(resolve, 650));
      await route.continue();
    });
    const scripts: string[] = [];
    let second = false;
    page.on('request', request => {
      if (request.url().endsWith('/button/article.bin')) second = true;
      if (!second && request.resourceType() === 'script') scripts.push(request.url());
    });
    await page.evaluate(() => {
      const link = (name: string) => document.querySelector<HTMLAnchorElement>(`nav.side a[data-ads-key="/components/${name}/"]`)!;
      const observer = new MutationObserver(() => {
        if (!document.querySelector('.component-article #examples')) return;
        observer.disconnect();
        link('button').click();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      link('table').click();
    });
    await expect(page).toHaveURL(/\/components\/button\/$/);
    await expect(page.locator('.demo-pre[data-interactive]').first()).toBeVisible();
    expect(second).toBe(true);
    expect(scripts).toEqual([]);
  });
});

test.describe('navigation before hydration', () => {
  test('FAQ search shows a styled Table before its scripts and styles arrive', async ({ page, baseURL }) => {
    await page.goto(new URL('docs/faq/', baseURL).href);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/_app/immutable/**', async route => {
      await gate;
      await route.continue();
    });
    try {
      await page.locator('.search input').fill('table');
      await page.locator('.sres a[href$="/components/table/"]').click();
      const input = page.locator('#example-own-search .ads-input');
      await expect(input).toHaveCSS('display', /^(inline-)?flex$/);
      await expect(input.locator('.ads-input-clear')).toHaveCSS('visibility', 'hidden');
      await expect(page.locator('.demo-pre[data-interactive]')).toHaveCount(0);
    } finally {
      release();
    }
  });

  async function openEnglishTab(page: Page, way: string) {
    await page.locator('.langwrap button').click();
    const english = page.locator('#lang-menu a[lang=en]');
    // A context menu follows the href without firing the click handler.
    if (way === 'context menu') {
      const url = await english.evaluate(link => (link as HTMLAnchorElement).href);
      const tab = await page.context().newPage();
      await tab.goto(url, { waitUntil: 'networkidle' });
      return tab;
    }
    const opened = page.context().waitForEvent('page');
    await english.click(way.startsWith('middle') ? { button: 'middle' } : { modifiers: ['ControlOrMeta'] });
    return opened;
  }

  for (const way of ['context menu', 'middle click @chromium', 'Ctrl+click @chromium']) {
    test(`English opens in another tab via ${way}`, async ({ page, baseURL }) => {
      await page.goto(new URL('components/button/?from=link#examples', baseURL).href);
      await expect(page.locator('#svelte-announcer')).toBeAttached();
      await page.locator('.langwrap button').click();
      await page.locator('#lang-menu a[lang=ru]').click();
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
      const next = await openEnglishTab(page, way);
      await expect(next).toHaveURL(new URL('components/button/?from=link#examples', baseURL).href);
      await expect(next.locator('#examples')).toHaveText('Examples');
      await next.reload({ waitUntil: 'networkidle' });
      await expect(next).toHaveURL(new URL('components/button/?from=link#examples', baseURL).href);
      await expect(next.locator('#examples')).toHaveText('Examples');
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
      expect(await next.evaluate(() => localStorage.getItem('ads-docs-lang'))).toBe('ru');
    });
  }

  for (const destination of ['heading', 'component']) {
    test(`English survives reload after following a ${destination} link in its own tab`, async ({ page, context, baseURL, browserName }) => {
      await page.goto('ru/components/button/');
      await expect(page.locator('#svelte-announcer')).toBeAttached();
      await page.evaluate(() => localStorage.setItem('ads-docs-lang', 'ru'));
      const tab = await openEnglishTab(page, browserName === 'chromium' ? 'Ctrl+click' : 'context menu');
      await tab.setViewportSize({ width: 1440, height: 900 });
      await expect(tab.locator('#svelte-announcer')).toBeAttached();
      if (destination === 'heading') {
        await tab.locator('.toc a[href="#examples"]').click();
        await expect(tab).toHaveURL(/button\/#examples$/);
      } else {
        await tab.locator('nav.side a[data-ads-key="/components/input/"]').click();
        await expect(tab).toHaveURL(/components\/input\/$/);
      }
      const path = destination === 'heading' ? 'components/button/#examples' : 'components/input/';
      const clean = new URL(path, baseURL).href;
      await tab.reload({ waitUntil: 'networkidle' });
      expect(tab.url()).toBe(clean);
      await expect(tab.locator('#examples')).toHaveText('Examples');
      const copied = await context.newPage();
      await copied.goto(clean);
      const russian = new URL('ru/' + path, baseURL).href;
      await expect(copied).toHaveURL(russian);
      await expect(copied.locator('#examples')).toHaveText('Примеры');

      // A regular selection ends the temporary English preference in this tab.
      await tab.locator('.langwrap button').click();
      await tab.locator('#lang-menu a[lang=ru]').click();
      await expect(tab).toHaveURL(russian);
      await tab.goto(clean);
      await expect(tab).toHaveURL(russian);
    });
  }

  for (const slug of ['table', 'form']) {
    test(`${slug} becomes interactive while background translations are blocked`, async ({ page, baseURL }) => {
      await page.goto(new URL('components/', baseURL).href);
      await expect(page.locator('#svelte-announcer')).toBeAttached();
      await page.evaluate(() => {
        const original = window.fetch;
        window.fetch = async (input, init) => {
          if (String(input).endsWith('/translations.bin')) {
            document.body.dataset.translationPriority = init?.priority;
            await new Promise(resolve => window.addEventListener('release-translations', resolve, { once: true }));
          }
          return original(input, init);
        };
      });
      try {
        await page.locator(`nav.side a[data-ads-key="/components/${slug}/"]`).click();
        await expect(page.locator('#examples')).toHaveText('Examples');
        await expect(page.locator('body')).toHaveAttribute('data-translation-priority', 'low');
        await expect(page.locator('.demo-pre[data-interactive]').first()).toBeAttached();
        await page.locator('.langwrap button').click();
        await page.locator('#lang-menu a[lang=ru]').click();
        await expect(page.locator('#examples')).toHaveText('Примеры');
      } finally {
        await page.evaluate(() => window.dispatchEvent(new Event('release-translations')));
      }
      await expect(page.locator('.toc a[href="#examples"]')).toHaveText('Примеры');
    });
  }

  test('the translations do not share the connection with the article: they start when it has arrived', async ({ page, baseURL }) => {
    await page.goto(new URL('components/', baseURL).href);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    // The headers of the article come at once, its body waits.
    await page.evaluate(() => {
      const original = window.fetch;
      window.fetch = async (input, init) => {
        const url = String(input);
        if (url.endsWith('/translations.bin')) document.body.dataset.translations = 'requested';
        const response = await original(input, init);
        if (!url.endsWith('/article.bin')) return response;
        const bytes = await response.arrayBuffer();
        document.body.dataset.article = 'headers';
        return new Response(new ReadableStream({
          start(controller) {
            window.addEventListener('release-article', () => {
              controller.enqueue(new Uint8Array(bytes));
              controller.close();
            }, { once: true });
          }
        }));
      };
    });
    const body = page.locator('body');
    await page.locator('nav.side a[data-ads-key="/components/table/"]').click();
    await expect(body).toHaveAttribute('data-article', 'headers');
    await page.waitForTimeout(300);
    await expect(body).not.toHaveAttribute('data-translations');
    await page.evaluate(() => window.dispatchEvent(new Event('release-article')));
    await expect(page.locator('#examples')).toHaveText('Examples');
    await expect(body).toHaveAttribute('data-translations', 'requested');
  });

  test('missing translations do not block a language switch during navigation', async ({ page, baseURL }) => {
    await page.goto(new URL('components/', baseURL).href);
    await expect(page.locator('#svelte-announcer')).toBeAttached();
    await page.route('**/translations.bin', route => route.abort());
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route('**/table/article.bin', async route => {
      await gate;
      await route.continue();
    });
    try {
      await page.locator('a.card[data-component=Table]').click();
      await page.locator('.langwrap button').click();
      await page.locator('#lang-menu a[lang=ru]').click();
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    } finally {
      release();
    }
    await expect(page.locator('.demo-pre[data-interactive]').first()).toBeAttached();
    await expect(page.locator('#examples')).toHaveText('Примеры');
  });

  for (const slug of ['checkbox', 'radio']) {
    test(`native ${slug} unlocks only after hydration`, async ({ page, baseURL }) => {
      let release!: () => void;
      const gate = new Promise<void>(resolve => { release = resolve; });
      await page.route('**/_app/immutable/**', async route => {
        if (route.request().resourceType() === 'script') await gate;
        await route.continue();
      });
      const preview = page.locator('#example-basic .demo-pre');
      const input = preview.locator(`input[type=${slug}]`);
      try {
        await page.goto(new URL(`components/${slug}/`, baseURL).href, { waitUntil: 'commit' });
        await expect(preview).toHaveAttribute('disabled', '');
        await expect(input).toBeDisabled();
        await expect(page.locator('#example-basic .demo-loading')).toBeVisible();
        await preview.locator('label').first().click({ force: true });
        await expect(input).toBeChecked({ checked: slug === 'checkbox' });
      } finally {
        release();
      }
      await activatePreview(preview);
      await preview.locator('label').first().click();
      await expect(input).toBeChecked({ checked: slug === 'radio' });
    });
  }

  test('Form examples unlock independently and validate edits after loading', async ({ page, baseURL }) => {
    const first = page.locator('.demo-pre').first();
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    await page.route(scriptFor('form/20-model'), async route => {
      await gate;
      await route.continue();
    });
    const preview = page.locator('#example-model .demo-pre');
    const input = preview.getByRole('textbox', { name: 'Username', exact: true });
    try {
      await page.goto(new URL('components/form/', baseURL).href, { waitUntil: 'domcontentloaded' });
      await preview.scrollIntoViewIfNeeded();
      await expect(page.locator('#example-model .demo-loading')).toBeVisible();
      await expect(first).toHaveAttribute('data-interactive', '');
      await expect(preview).toHaveAttribute('disabled', '');
      await expect(input).toBeDisabled();
    } finally {
      release();
    }
    await activatePreview(preview);
    await input.fill('ab');
    await expect(input).toHaveValue('ab');
    await expect(preview.getByText('At least 3 characters')).toBeVisible();
    await expect(preview.locator('pre')).toContainText('"username": "ab"');
  });

  test('a failed example offers retry and a reload if the browser cached the failure', async ({ page, baseURL }) => {
    const script = scriptFor('form/20-model');
    await page.route(script, route => route.abort());
    await page.goto(new URL('components/form/', baseURL).href);
    const example = page.locator('#example-model');
    await example.scrollIntoViewIfNeeded();
    const retry = example.locator('.demo-loading.failed button');
    await expect(retry).toHaveText('Retry');
    await expect(example.locator('.demo-pre')).toHaveAttribute('disabled', '');
    await page.unroute(script);
    await retry.click();
    await expect(example.locator('[data-interactive]').or(retry.filter({ hasText: 'Reload' }))).toBeVisible();
  });

  for (const [slug, file, selector, state, result] of [
    ['table', '11-expand', 'tbody button.ads-table-row-expand-icon', 'aria-expanded', 'true'],
    ['form', '11-initial-hidden', '[role=switch][aria-label=hidden]', 'aria-checked', 'false'],
    ['config-provider', '05-theme', '[role=switch][aria-label=Dark]', 'aria-checked', 'true']
  ]) {
    test(`a deferred ${slug} ignores clicks until ready`, async ({ page, baseURL }) => {
      const example = file.slice(3);
      let release!: () => void;
      const gate = new Promise<void>(resolve => { release = resolve; });
      await page.route(scriptFor(`${slug}/${file}`), async route => {
        await gate;
        await route.continue();
      });
      const preview = page.locator(`#example-${example} .demo-pre`);
      const control = preview.locator(selector).first();
      try {
        await page.goto(new URL(`components/${slug}/`, baseURL).href, { waitUntil: 'domcontentloaded' });
        await control.scrollIntoViewIfNeeded();
        await expect(page.locator(`#example-${example} .demo-loading`)).toBeVisible();
        await control.click({ force: true });
        await expect(control).toBeDisabled();
      } finally {
        release();
      }
      await activatePreview(preview);
      await expect(control).toHaveAttribute(state, result === 'true' ? 'false' : 'true');
      await control.click();
      await expect(control).toHaveAttribute(state, result);
    });
  }
});
