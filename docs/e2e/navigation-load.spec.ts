import { test, expect } from '@playwright/test';

test.describe('navigation resources', () => {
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

  for (const way of ['context menu', 'middle click @chromium', 'Ctrl+click @chromium']) {
    test(`English opens in another tab via ${way}`, async ({ page, context, baseURL }) => {
      await page.goto(new URL('components/button/?from=link#examples', baseURL).href);
      await expect(page.locator('#svelte-announcer')).toBeAttached();
      await page.locator('.langwrap button').click();
      await page.locator('#lang-menu a[lang=ru]').click();
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
      await page.locator('.langwrap button').click();
      const english = page.locator('#lang-menu a[lang=en]');
      // Opening the link via the browser's context menu follows its href without firing click.
      const opened = context.waitForEvent('page');
      if (way === 'context menu') {
        const url = await english.evaluate(link => (link as HTMLAnchorElement).href);
        const tab = await context.newPage();
        await tab.goto(url, { waitUntil: 'networkidle' });
      } else {
        await english.click(way.startsWith('middle') ? { button: 'middle' } : { modifiers: ['ControlOrMeta'] });
      }
      const next = await opened;
      await expect(next).toHaveURL(new URL('components/button/?from=link#examples', baseURL).href);
      await expect(next.locator('#examples')).toHaveText('Examples');
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
      expect(await next.evaluate(() => localStorage.getItem('ads-docs-lang'))).toBe('ru');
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
    test(`native ${slug} changes immediately and keeps its value after hydration`, async ({ page, baseURL }) => {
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
        await preview.locator('label').first().click();
        expect(await input.isChecked()).toBe(slug === 'radio');
        const icon = preview.locator(`.ads-${slug}-icon`);
        await expect.poll(() => icon.evaluate(el => getComputedStyle(el, '::after').opacity))
          .toBe(slug === 'radio' ? '1' : '0');
        await expect(preview).not.toHaveAttribute('data-interactive', '');
      } finally {
        release();
      }
      await expect(preview).toHaveAttribute('data-interactive', '');
      await expect(input).toBeChecked({ checked: slug === 'radio' });
    });
  }

  for (const [slug, example, selector, state, result] of [
    ['table', 'expand', 'tbody button.ads-table-row-expand-icon', 'aria-expanded', 'true'],
    ['form', 'initial-hidden', '[role=switch][aria-label=hidden]', 'aria-checked', 'false'],
    ['config-provider', 'theme', '[role=switch][aria-label=Dark]', 'aria-checked', 'true']
  ]) {
    test(`the first click on a deferred ${slug} control takes effect once`, async ({ page, baseURL }) => {
      await page.goto(new URL(`components/${slug}/`, baseURL).href);
      await expect(page.locator('.demo-pre[data-interactive]').first()).toBeAttached();
      let release!: () => void;
      const gate = new Promise<void>(resolve => { release = resolve; });
      await page.route('**/_app/immutable/**', async route => {
        await gate;
        await route.continue();
      });
      const preview = page.locator(`#example-${example} .demo-pre`);
      const control = preview.locator(selector).first();
      try {
        await control.click();
        await expect(preview).toHaveAttribute('aria-busy', 'true');
      } finally {
        release();
      }
      await expect(preview).toHaveAttribute('data-interactive', '');
      await expect(control).toHaveAttribute(state, result);
    });
  }
});
