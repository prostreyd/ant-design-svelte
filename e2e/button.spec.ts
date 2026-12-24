import { expect, test, type Locator, type Page } from '@playwright/test';

/**
 * Resolves a CSS custom property to the browser's computed value for `property`,
 * so assertions compare against the design tokens rather than hard-coded colors.
 */
async function resolveToken(page: Page, property: string, token: string): Promise<string> {
  return page.evaluate(
    ({ property, token }) => {
      const probe = document.createElement('div');
      document.body.append(probe);
      (probe.style as unknown as Record<string, string>)[property] = `var(${token})`;
      const value = getComputedStyle(probe).getPropertyValue(property);
      probe.remove();
      return value;
    },
    { property, token }
  );
}

async function computed(locator: Locator, property: string): Promise<string> {
  return locator.evaluate(
    (element, prop) => getComputedStyle(element).getPropertyValue(prop),
    property
  );
}

const TRANSPARENT = ['rgba(0, 0, 0, 0)', 'transparent'];

test.describe('Button visual states', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('default: hover changes the border to the primary color', async ({ page }) => {
    const button = page.getByTestId('default');
    const primary = await resolveToken(page, 'border-top-color', '--ads-color-primary-text-hover');

    await expect.poll(() => computed(button, 'border-top-color')).not.toBe(primary);
    await button.hover();
    await expect.poll(() => computed(button, 'border-top-color')).toBe(primary);
  });

  test('primary: base, hover, and active backgrounds use the primary tokens', async ({
    page
  }) => {
    const button = page.getByTestId('primary');
    const base = await resolveToken(page, 'background-color', '--ads-color-primary-solid');
    const hover = await resolveToken(page, 'background-color', '--ads-color-primary-solid-hover');
    const active = await resolveToken(page, 'background-color', '--ads-color-primary-solid-active');

    expect(await computed(button, 'background-color')).toBe(base);

    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe(hover);

    await page.mouse.down();
    await expect.poll(() => computed(button, 'background-color')).toBe(active);
    await page.mouse.up();
  });

  test('primary keeps the inverse text color in every state', async ({ page }) => {
    const button = page.getByTestId('primary');
    const inverse = await resolveToken(page, 'color', '--ads-color-text-inverse');

    expect(await computed(button, 'color')).toBe(inverse);
    await button.hover();
    expect(await computed(button, 'color')).toBe(inverse);
  });

  test('text: transparent at rest and tinted on hover', async ({ page }) => {
    const button = page.getByTestId('text');
    const hover = await resolveToken(page, 'background-color', '--ads-button-text-hover-bg');

    expect(TRANSPARENT).toContain(await computed(button, 'background-color'));
    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe(hover);
  });

  test('text: keeps its text color on hover and pressed, and is tinted while pressed', async ({ page }) => {
    const button = page.getByTestId('text');
    const text = await resolveToken(page, 'color', '--ads-color-text');
    const active = await resolveToken(page, 'background-color', '--ads-button-text-active-bg');

    expect(await computed(button, 'color')).toBe(text);
    await button.hover();
    await expect.poll(() => computed(button, 'color')).toBe(text);
    await page.mouse.down();
    await expect.poll(() => computed(button, 'background-color')).toBe(active);
    expect(await computed(button, 'color')).toBe(text);
    await page.mouse.up();
  });

  test('link: text color changes to the link hover color on hover and to the link active color when pressed', async ({ page }) => {
    const button = page.getByTestId('link');
    const link = await resolveToken(page, 'color', '--ads-color-link');
    const linkHover = await resolveToken(page, 'color', '--ads-color-link-hover');
    const linkActive = await resolveToken(page, 'color', '--ads-color-link-active');

    expect(await computed(button, 'color')).toBe(link);
    await button.hover();
    await expect.poll(() => computed(button, 'color')).toBe(linkHover);
    await page.mouse.down();
    await expect.poll(() => computed(button, 'color')).toBe(linkActive);
    await page.mouse.up();
  });

  test('danger primary: danger, hover, and active backgrounds', async ({ page }) => {
    const button = page.getByTestId('danger-primary');
    const base = await resolveToken(page, 'background-color', '--ads-color-danger-solid');
    const hover = await resolveToken(page, 'background-color', '--ads-color-danger-solid-hover');
    const active = await resolveToken(page, 'background-color', '--ads-color-danger-solid-active');

    expect(await computed(button, 'background-color')).toBe(base);
    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe(hover);
    await page.mouse.down();
    await expect.poll(() => computed(button, 'background-color')).toBe(active);
    await page.mouse.up();
  });

  test('ghost primary: transparent background with a primary border', async ({ page }) => {
    const button = page.getByTestId('ghost-primary');
    const primary = await resolveToken(page, 'border-top-color', '--ads-color-primary-text');

    expect(TRANSPARENT).toContain(await computed(button, 'background-color'));
    expect(await computed(button, 'border-top-color')).toBe(primary);
  });

  test('disabled: token colors, not-allowed cursor, and no hover change', async ({ page }) => {
    const button = page.getByTestId('disabled');
    const background = await resolveToken(page, 'background-color', '--ads-color-bg-container-disabled');
    const color = await resolveToken(page, 'color', '--ads-color-text-disabled');

    expect(await computed(button, 'background-color')).toBe(background);
    expect(await computed(button, 'color')).toBe(color);
    expect(await computed(button, 'cursor')).toBe('not-allowed');

    await button.hover();
    expect(await computed(button, 'background-color')).toBe(background);
  });

  test('loading: spinner is animated and the button shows the default cursor', async ({
    page
  }) => {
    const button = page.getByTestId('loading');
    const spinner = button.locator('.ads-btn-loading-icon');

    await expect(spinner).toBeVisible();
    // Svelte scopes keyframe names with a hash, so match the suffix.
    expect(await computed(spinner, 'animation-name')).toMatch(/ads-btn-spin$/);
    expect(await computed(button, 'cursor')).toBe('default');

    const first = await computed(spinner, 'transform');
    await expect.poll(() => computed(spinner, 'transform')).not.toBe(first);
  });

  test('focus ring appears for keyboard focus and not for mouse focus', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const hover = await resolveToken(page, 'color', '--ads-color-primary-text-hover');
    const outline = await resolveToken(page, 'outline-color', '--ads-color-focus-outline');

    // Keyboard focus: the first Tab stop is the default button.
    const keyboardTarget = page.getByTestId('default');
    const text = await computed(keyboardTarget, 'color');
    const border = await computed(keyboardTarget, 'border-top-color');
    await page.keyboard.press('Tab');
    await expect(keyboardTarget).toBeFocused();
    expect(await computed(keyboardTarget, 'outline-style')).toBe('solid');
    await expect(keyboardTarget).toHaveCSS('color', text);
    await expect(keyboardTarget).toHaveCSS('border-top-color', border);
    await expect(keyboardTarget).toHaveCSS('outline-width', '2px');
    await expect(keyboardTarget).toHaveCSS('outline-offset', '2px');
    await expect(keyboardTarget).toHaveCSS('outline-color', outline);
    const ring = await computed(keyboardTarget, 'outline');

    await keyboardTarget.hover();
    await expect(keyboardTarget).toHaveCSS('color', hover);
    await expect(keyboardTarget).toHaveCSS('border-top-color', hover);
    await expect(keyboardTarget).toHaveCSS('outline', ring);
    await page.mouse.move(0, 0);
    await expect(keyboardTarget).toHaveCSS('border-top-color', border);
    await expect(keyboardTarget).toHaveCSS('outline', ring);

    // Mouse focus: clicking a different button must not show the focus ring.
    const mouseTarget = page.getByTestId('primary');
    await mouseTarget.click();
    await expect(mouseTarget).toBeFocused();
    expect(await computed(mouseTarget, 'outline-style')).toBe('none');
  });

  test('size tokens set the heights of small, default, and large buttons', async ({ page }) => {
    const small = await resolveToken(page, 'height', '--ads-control-height-sm');
    const medium = await resolveToken(page, 'height', '--ads-control-height');
    const large = await resolveToken(page, 'height', '--ads-control-height-lg');

    expect(await computed(page.getByTestId('small'), 'height')).toBe(small);
    expect(await computed(page.getByTestId('default'), 'height')).toBe(medium);
    expect(await computed(page.getByTestId('large'), 'height')).toBe(large);
  });

  test('block stretches to the full width of its container', async ({ page }) => {
    const block = page.getByTestId('block');
    // Content width of the parent: its clientWidth minus horizontal padding.
    const contentWidth = await block.evaluate((element) => {
      const parent = element.parentElement;
      if (!parent) return 0;
      const style = getComputedStyle(parent);
      return (
        parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      );
    });
    const width = await block.evaluate((element) => element.getBoundingClientRect().width);
    expect(width).toBe(contentWidth);
  });

  test('circle is square and fully rounded; round uses a pill radius', async ({ page }) => {
    const circle = page.getByTestId('circle');
    const circleBox = await circle.boundingBox();
    expect(circleBox?.width).toBe(circleBox?.height);
    expect(await computed(circle, 'border-radius')).toBe('50%');

    const round = page.getByTestId('round');
    const roundBox = await round.boundingBox();
    expect(parseFloat(await computed(round, 'border-radius'))).toBe(roundBox?.height);
  });

  test('labels do not wrap', async ({ page }) => {
    expect(await computed(page.getByTestId('primary'), 'white-space')).toBe('nowrap');
  });
});

test.describe('Button interaction in a real browser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('an enabled button counts clicks, mouse and keyboard', async ({ page }) => {
    const count = page.getByTestId('clicks');
    await expect(count).toHaveText('0');

    await page.getByTestId('primary').click();
    await expect(count).toHaveText('1');

    await page.getByTestId('primary').focus();
    await page.keyboard.press('Enter');
    await expect(count).toHaveText('2');

    await page.keyboard.press('Space');
    await expect(count).toHaveText('3');
  });

  test('a disabled button does not count clicks', async ({ page }) => {
    await page.getByTestId('disabled').click({ force: true });
    await expect(page.getByTestId('clicks')).toHaveText('0');
  });

  test('a loading button does not count clicks', async ({ page }) => {
    await page.getByTestId('loading').click({ force: true });
    await expect(page.getByTestId('clicks')).toHaveText('0');
  });

  test('an enabled anchor navigates; a disabled anchor does not', async ({ page }) => {
    await page.getByTestId('anchor-disabled').click({ force: true });
    expect(new URL(page.url()).hash).toBe('');

    await page.getByTestId('anchor').click();
    expect(new URL(page.url()).hash).toBe('#anchor-target');
  });
});

// ---------------------------------------------------------------------------
// Regression tests for the bugs found in review. Each one failed before the fix.
// ---------------------------------------------------------------------------

type Rgba = { r: number; g: number; b: number; a: number };

/** Contrast helpers run in the page so they use the browser's computed colours. */
async function installContrastHelpers(page: Page): Promise<void> {
  await page.evaluate(() => {
    const parse = (value: string): Rgba => {
      const m = value.match(/rgba?\(([^)]+)\)/);
      if (!m) throw new Error(`Unsupported colour: ${value}`);
      const [r, g, b, a = '1'] = m[1].split(/[ ,/]+/).filter(Boolean);
      return { r: +r, g: +g, b: +b, a: +a };
    };
    const over = (top: Rgba, bottom: Rgba): Rgba => {
      const a = top.a + bottom.a * (1 - top.a);
      const mix = (t: number, b: number) => (t * top.a + b * bottom.a * (1 - top.a)) / a;
      return { r: mix(top.r, bottom.r), g: mix(top.g, bottom.g), b: mix(top.b, bottom.b), a };
    };
    const luminance = (c: Rgba) => {
      const f = (v: number) => {
        const x = v / 255;
        return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
    };
    const ratio = (a: Rgba, b: Rgba) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    /** Background actually seen behind the element's own surface. */
    const backdrop = (element: Element): Rgba => {
      const layers: Rgba[] = [];
      for (let node: Element | null = element.parentElement; node; node = node.parentElement) {
        const c = parse(getComputedStyle(node).backgroundColor);
        layers.push(c);
        if (c.a === 1) break;
      }
      return layers.reduceRight<Rgba>((below, layer) => over(layer, below), {
        r: 255,
        g: 255,
        b: 255,
        a: 1
      });
    };
    (window as unknown as Record<string, unknown>).__contrast = (element: Element) => {
      const style = getComputedStyle(element);
      const surface = over(parse(style.backgroundColor), backdrop(element));
      const text = over(parse(style.color), surface);
      return ratio(text, surface);
    };
    (window as unknown as Record<string, unknown>).__ringContrast = (element: Element) => {
      const style = getComputedStyle(element);
      const color = parse(style.outlineColor);
      // The opacity of the element dims its outline too (a loading button).
      const ring = over({ ...color, a: color.a * Number(style.opacity) }, backdrop(element));
      return ratio(ring, backdrop(element));
    };
  });
}

const MATRIX_TYPES = ['default', 'primary', 'dashed', 'text', 'link'] as const;
const MATRIX_IDS = MATRIX_TYPES.flatMap((type) =>
  ['plain', 'danger'].flatMap((danger) =>
    ['solid', 'ghost'].map((ghost) => `m-${type}-${danger}-${ghost}`)
  )
);

for (const theme of ['light', 'dark'] as const) {
  test.describe(`Button text contrast, ${theme} theme`, () => {
    // 20 combinations with several browser commands each. WebKit needs about a second per combination.
    test.describe.configure({ timeout: 120_000 });

    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      await installContrastHelpers(page);
    });

    const contrastOf = (page: Page, id: string) =>
      page
        .getByTestId(id)
        .evaluate((element) => (window as unknown as { __contrast(e: Element): number }).__contrast(element));

    test('rest: every type, danger, and ghost combination reaches 4.5:1', async ({ page }) => {
      const failures: string[] = [];
      for (const id of MATRIX_IDS) {
        const ratio = await contrastOf(page, id);
        if (ratio < 4.5) failures.push(`${id} ${ratio.toFixed(2)}`);
      }
      expect(failures).toEqual([]);
    });

    test('hover: every combination reaches 4.5:1', async ({ page }) => {
      const failures: string[] = [];
      for (const id of MATRIX_IDS) {
        await page.getByTestId(id).hover();
        const ratio = await contrastOf(page, id);
        if (ratio < 4.5) failures.push(`${id} ${ratio.toFixed(2)}`);
      }
      expect(failures).toEqual([]);
    });

    test('keyboard focus: every combination reaches 4.5:1 and the ring is visible', async ({ page }) => {
      await page.keyboard.press('Tab');
      // One round trip for all combinations: the focus is moved and measured inside the page.
      const results = await page.evaluate((ids) => {
        const w = window as unknown as { __contrast(e: Element): number; __ringContrast(e: Element): number };
        return ids.map((id) => {
          const element = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
          element.focus();
          return { id, focusVisible: element.matches(':focus-visible'), ratio: w.__contrast(element), ring: w.__ringContrast(element) };
        });
      }, MATRIX_IDS);
      const failures: string[] = [];
      for (const { id, focusVisible, ratio, ring } of results) {
        if (!focusVisible) failures.push(`${id} not focus-visible`);
        if (ratio < 4.5) failures.push(`${id} text ${ratio.toFixed(2)}`);
        if (!(ring >= 3)) failures.push(`${id} ring ${ring.toFixed(2)}`);
      }
      expect(failures).toEqual([]);
    });

    test('pressed: every combination reaches 4.5:1', async ({ page }) => {
      const failures: string[] = [];
      for (const id of MATRIX_IDS) {
        await page.getByTestId(id).hover();
        await page.mouse.down();
        const ratio = await contrastOf(page, id);
        await page.mouse.up();
        if (ratio < 4.5) failures.push(`${id} ${ratio.toFixed(2)}`);
      }
      expect(failures).toEqual([]);
    });
  });
}

test.describe('Button state colours', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  test('primary: keyboard focus keeps the inverse text on the solid fill', async ({ page }) => {
    const inverse = await resolveToken(page, 'color', '--ads-color-text-inverse');
    const fill = await resolveToken(page, 'background-color', '--ads-color-primary-solid');
    const button = page.getByTestId('m-primary-plain-solid');

    await page.keyboard.press('Tab');
    await button.focus();
    expect(await computed(button, 'color')).toBe(inverse);
    expect(await computed(button, 'background-color')).toBe(fill);
  });

  test('danger default and text: hover uses the danger palette, not the primary one', async ({
    page
  }) => {
    const hover = await resolveToken(page, 'color', '--ads-color-danger-text-hover');
    const borderHover = await resolveToken(page, 'border-top-color', '--ads-color-danger-text-hover');

    for (const id of ['m-default-danger-solid', 'm-text-danger-solid', 'm-link-danger-solid']) {
      await page.getByTestId(id).hover();
      expect(await computed(page.getByTestId(id), 'color'), id).toBe(hover);
    }
    await page.getByTestId('m-default-danger-solid').hover();
    expect(await computed(page.getByTestId('m-default-danger-solid'), 'border-top-color')).toBe(
      borderHover
    );
  });

  test('ghost primary: stays transparent on hover and uses the hover foreground', async ({
    page
  }) => {
    const hoverColor = await resolveToken(page, 'color', '--ads-color-primary-text-hover');
    const button = page.getByTestId('m-primary-plain-ghost');

    await button.hover();
    expect(TRANSPARENT).toContain(await computed(button, 'background-color'));
    expect(await computed(button, 'color')).toBe(hoverColor);
    expect(await computed(button, 'border-top-color')).toBe(hoverColor);
  });

  test('ghost danger primary: uses the danger palette', async ({ page }) => {
    const danger = await resolveToken(page, 'color', '--ads-color-danger-text');
    const button = page.getByTestId('m-primary-danger-ghost');

    expect(TRANSPARENT).toContain(await computed(button, 'background-color'));
    expect(await computed(button, 'color')).toBe(danger);
    expect(await computed(button, 'border-top-color')).toBe(danger);
  });

  test('ghost default and dashed: transparent background at rest and on hover', async ({
    page
  }) => {
    for (const id of ['m-default-plain-ghost', 'm-dashed-plain-ghost']) {
      const button = page.getByTestId(id);
      expect(TRANSPARENT, id).toContain(await computed(button, 'background-color'));
      await button.hover();
      expect(TRANSPARENT, id).toContain(await computed(button, 'background-color'));
    }
  });

  test('a non-ghost default button keeps its container background', async ({ page }) => {
    const container = await resolveToken(page, 'background-color', '--ads-color-bg-container');
    expect(await computed(page.getByTestId('m-default-plain-solid'), 'background-color')).toBe(
      container
    );
  });
});

// A loading button keeps the colors of its type; it is not painted as a disabled one (specs/button.md, "Loading").
test.describe('Button loading colors', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  /** Every color of the surface of a button. */
  const look = (locator: Locator) =>
    locator.evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.color, style.backgroundColor, style.borderTopColor, style.borderTopStyle].join(' | ');
    });

  for (const theme of ['light', 'dark'] as const) {
    test(`loading: every type, danger and ghost combination keeps its colors, ${theme} theme`, async ({ page }) => {
      await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
      for (const id of MATRIX_IDS) {
        const busy = page.getByTestId(id.replace(/^m-/, 'b-'));
        expect(await look(busy), id).toBe(await look(page.getByTestId(id)));
        expect(await computed(busy, 'cursor'), id).toBe('default');
      }
    });

    test(`loading: no dimming with the accessible colors and in the dark theme, ${theme} theme`, async ({ page }) => {
      await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
      expect(await computed(page.getByTestId('b-primary-plain-solid'), 'opacity')).toBe('1');
    });
  }

  test('loading: neither the pointer over it nor a press changes a color', async ({ page }) => {
    for (const id of ['b-primary-plain-solid', 'b-default-plain-solid', 'b-text-danger-solid', 'b-link-plain-solid']) {
      const button = page.getByTestId(id);
      const rest = await look(button);
      await button.hover();
      expect(await look(button), `${id} hover`).toBe(rest);
      await page.mouse.down();
      expect(await look(button), `${id} pressed`).toBe(rest);
      await page.mouse.up();
    }
  });

  test('loading: a primary button that starts loading keeps its fill', async ({ page }) => {
    const button = page.getByTestId('b-toggle');
    const fill = await resolveToken(page, 'background-color', '--ads-color-primary-solid');
    const hover = await resolveToken(page, 'background-color', '--ads-color-primary-solid-hover');
    await button.click();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    // The pointer is still over the button and changes nothing: the fill of the resting button, not of the hovered one.
    await expect.poll(() => computed(button, 'background-color')).toBe(fill);
    expect(fill).not.toBe(hover);
  });

  test('loading: a loading link keeps the colors of its type', async ({ page }) => {
    expect(await look(page.getByTestId('b-anchor'))).toBe(await look(page.getByTestId('m-primary-plain-solid')));
    expect(await computed(page.getByTestId('b-anchor'), 'cursor')).toBe('default');
  });

  test('disabled with loading: the disabled look, not dimmed on top of it', async ({ page }) => {
    const button = page.getByTestId('b-disabled');
    const background = await resolveToken(page, 'background-color', '--ads-color-bg-container-disabled');
    expect(await computed(button, 'background-color')).toBe(background);
    expect(await computed(button, 'cursor')).toBe('not-allowed');
    expect(await computed(button, 'opacity')).toBe('1');
  });
});

test.describe('Button focus, links, and motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loading: a focused button keeps keyboard focus when loading starts', async ({ page }) => {
    const button = page.getByTestId('load-toggle');

    await page.keyboard.press('Tab');
    await button.focus();
    await expect(button).toBeFocused();
    await page.keyboard.press('Enter');

    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toBeFocused();
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('BUTTON');
  });

  test('a loading button ignores repeated Enter and Space presses', async ({ page }) => {
    const button = page.getByTestId('loading');
    await button.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    await expect(page.getByTestId('clicks')).toHaveText('0');
  });

  test('disabled anchor: has no href and does not open on a middle click', async ({
    page,
    context
  }) => {
    const link = page.getByTestId('anchor-disabled');
    await expect(link).not.toHaveAttribute('href');
    await expect(link).toHaveAttribute('aria-disabled', 'true');

    const opened: string[] = [];
    context.on('page', (created) => opened.push(created.url()));
    await link.click({ button: 'middle', force: true });
    await page.waitForTimeout(300);
    expect(opened).toEqual([]);
    expect(new URL(page.url()).hash).toBe('');
  });

  test('reduced motion: colour transitions are off and the spinner is slower', async ({ page }) => {
    const button = page.getByTestId('primary');
    const spinner = page.getByTestId('loading').locator('.ads-btn-loading-icon');
    const normal = await computed(spinner, 'animation-duration');
    expect(await computed(button, 'transition-duration')).not.toBe('0s');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    const slow = await resolveToken(page, 'animation-duration', '--ads-motion-duration-spinner-reduced');
    expect(await computed(button, 'transition-property')).toBe('none');
    expect(await computed(spinner, 'animation-duration')).toBe(slow);
    expect(slow).not.toBe(normal);
  });
});

// ---------------------------------------------------------------------------
// The default colors are Ant Design's own. The fixture loads tokens-accessible.css for the contrast tests above,
// so these tests take it out of the page and look at what a consumer gets with tokens.css alone.
// ---------------------------------------------------------------------------

test.describe('Button default colors (tokens.css alone)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const removed = await page.evaluate(() => {
      const style = document.querySelector('style[data-vite-dev-id$="tokens-accessible.css"]');
      style?.remove();
      return Boolean(style);
    });
    expect(removed, 'the accessible stylesheet was not found in the page').toBe(true);
  });

  test('loading: the primary fill and the white text stay, at the opacity 0.65', async ({ page }) => {
    const button = page.getByTestId('b-primary-plain-solid');
    expect(await computed(button, 'background-color')).toBe('rgb(22, 119, 255)');
    expect(await computed(button, 'color')).toBe('rgb(255, 255, 255)');
    expect(await computed(button, 'opacity')).toBe('0.65');
  });

  test('loading: the focus ring of the dimmed button still reaches 3:1 against the page', async ({ page }) => {
    await installContrastHelpers(page);
    await page.keyboard.press('Tab');
    const ids = ['b-primary-plain-solid', 'b-default-plain-solid', 'b-text-danger-solid'];
    const results = await page.evaluate(
      (list) =>
        list.map((id) => {
          const element = document.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
          element.focus();
          const ring = (window as unknown as { __ringContrast(e: Element): number }).__ringContrast(element);
          return { id, focusVisible: element.matches(':focus-visible'), opacity: getComputedStyle(element).opacity, ring };
        }),
      ids
    );
    for (const { id, focusVisible, opacity, ring } of results) {
      expect(focusVisible, id).toBe(true);
      expect(opacity, id).toBe('0.65');
      expect(ring, id).toBeGreaterThanOrEqual(3);
    }
  });

  test('loading: forced colors take the dimming away', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await expect.poll(() => computed(page.getByTestId('b-primary-plain-solid'), 'opacity')).toBe('1');
  });

  test('primary: #1677ff, #4096ff on hover and #0958d9 when pressed', async ({ page }) => {
    const button = page.getByTestId('primary');
    expect(await computed(button, 'background-color')).toBe('rgb(22, 119, 255)');
    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe('rgb(64, 150, 255)');
    await page.mouse.down();
    await expect.poll(() => computed(button, 'background-color')).toBe('rgb(9, 88, 217)');
    await page.mouse.up();
  });

  test('danger primary: #ff4d4f, #ff7875 on hover and #d9363e when pressed', async ({ page }) => {
    const button = page.getByTestId('danger-primary');
    expect(await computed(button, 'background-color')).toBe('rgb(255, 77, 79)');
    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe('rgb(255, 120, 117)');
    await page.mouse.down();
    await expect.poll(() => computed(button, 'background-color')).toBe('rgb(217, 54, 62)');
    await page.mouse.up();
  });

  test('link: #1677ff, #69b1ff on hover and #0958d9 when pressed', async ({ page }) => {
    const button = page.getByTestId('link');
    expect(await computed(button, 'color')).toBe('rgb(22, 119, 255)');
    await button.hover();
    await expect.poll(() => computed(button, 'color')).toBe('rgb(105, 177, 255)');
    await page.mouse.down();
    await expect.poll(() => computed(button, 'color')).toBe('rgb(9, 88, 217)');
    await page.mouse.up();
  });

  test('default: the border and the text turn #4096ff on hover and #0958d9 when pressed', async ({ page }) => {
    const button = page.getByTestId('default');
    await button.hover();
    await expect.poll(() => computed(button, 'color')).toBe('rgb(64, 150, 255)');
    expect(await computed(button, 'border-top-color')).toBe('rgb(64, 150, 255)');
    await page.mouse.down();
    await expect.poll(() => computed(button, 'color')).toBe('rgb(9, 88, 217)');
    await page.mouse.up();
  });

  test('text: the background is rgba(0, 0, 0, 0.04) on hover and the text keeps its color', async ({ page }) => {
    const button = page.getByTestId('text');
    const color = await computed(button, 'color');
    await button.hover();
    await expect.poll(() => computed(button, 'background-color')).toBe('rgba(0, 0, 0, 0.04)');
    expect(await computed(button, 'color')).toBe(color);
  });
});

test.describe('Button margin', () => {
  // Old Safari gives a button a margin of its own (the floor smoke measures it); the library takes it away without taking the
  // say of the application.
  test('a button has no margin of its own, and a margin from a class or a selector of the application wins', async ({ page }) => {
    await page.goto('/');
    const button = page.getByTestId('default');
    await expect(button).toHaveCSS('margin', '0px');
    await page.addStyleTag({ content: 'button { margin-left: 3px } .mine { margin-top: 7px }' });
    await button.evaluate((element) => element.classList.add('mine'));
    await expect(button).toHaveCSS('margin-left', '3px');
    await expect(button).toHaveCSS('margin-top', '7px');
  });
});

test('a text longer than the room is cut inside the button', async ({ page }) => {
  await page.goto('/#menu-tight');
  await page.reload();
  const buttons = page.getByTestId('buttons').locator('.ads-btn');
  await expect(buttons).toHaveCount(2);
  const widths = await buttons.evaluateAll((all) =>
    all.map((button) => {
      const text = button.querySelector('.ads-btn-content')!;
      return {
        button: button.getBoundingClientRect().width,
        inside: text.getBoundingClientRect().right <= button.getBoundingClientRect().right,
        dots: getComputedStyle(text).textOverflow
      };
    })
  );
  for (const one of widths) {
    expect(one.button).toBeLessThanOrEqual(260);
    expect(one.inside).toBe(true);
    expect(one.dots).toBe('ellipsis');
  }
});

test('a text that fits is not touched by the cut: its last letter has room and what hangs over it is seen', async ({ page }) => {
  await page.goto('/');
  const room = await page.getByTestId('default').locator('.ads-btn-content').evaluate((content) => {
    const range = document.createRange();
    range.selectNodeContents(content);
    const [text, edge] = [range.getBoundingClientRect(), content.getBoundingClientRect()];
    return { start: text.left - edge.left, end: edge.right - text.right, vertical: getComputedStyle(content).overflowY };
  });
  expect(room.start).toBeGreaterThanOrEqual(1);
  expect(room.end).toBeGreaterThanOrEqual(1);
  expect(room.vertical).toBe('visible');
});

// The spinner takes the place of the icon (specs/button.md, B3, B4).
test.describe('Button: the place of the spinner', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1000, height: 900 });
    await page.goto('/#button');
    await expect(page.getByTestId('field')).toBeVisible();
  });

  /** The place and the size of every case and neighbor. */
  const places = (page: Page) =>
    page.locator('[data-testid="case"], [data-testid="neighbor"]').evaluateAll((all) =>
      all.map((one) => {
        const box = one.getBoundingClientRect();
        return [box.left, box.top, box.width, box.height].map((value) => Math.round(value * 10) / 10);
      })
    );

  test('B4: a button with an icon keeps its place and size when loading starts and ends, and so do its neighbors', async ({ page }) => {
    const before = await places(page);
    expect(before).toHaveLength(150);
    await page.getByTestId('toggle').click();
    await expect(page.getByTestId('case').first()).toHaveAttribute('aria-busy', 'true');
    expect(await places(page)).toEqual(before);
    await page.getByTestId('toggle').click();
    await expect(page.getByTestId('case').first()).not.toHaveAttribute('aria-busy');
    expect(await places(page)).toEqual(before);
  });

  test('B4: a button without an icon grows, but does not move up or down in a line of text', async ({ page }) => {
    const lines = () =>
      page.getByTestId('line').locator('.ads-btn').evaluateAll((all) =>
        all.map((one) => {
          const box = one.getBoundingClientRect();
          return [box.top, box.height].map((value) => Math.round(value * 10) / 10);
        })
      );
    const before = await lines();
    expect(before).toHaveLength(12);
    await page.getByTestId('toggle').click();
    await expect(page.getByTestId('line').first().locator('.ads-btn').first()).toHaveAttribute('aria-busy', 'true');
    expect(await lines()).toEqual(before);
  });

  test('B4: the spinner, or the own loading icon, stands in the middle of the place of the icon, which is not seen', async ({ page }) => {
    await page.getByTestId('toggle').click();
    const cases = page.getByTestId('case');
    await expect(cases.first().locator('.ads-btn-icon')).toBeHidden();
    await expect(cases.first().locator('.ads-btn-loading-icon')).toBeVisible();
    const off = await cases.evaluateAll((all) =>
      all.map((one) => {
        const place = one.querySelector('.ads-btn-icon')!.getBoundingClientRect();
        const spinner = one.querySelector('.ads-btn-loading-icon')!;
        const drawn = (spinner.querySelector('svg') ?? spinner).getBoundingClientRect();
        return Math.max(
          Math.abs(place.left + place.width / 2 - drawn.left - drawn.width / 2),
          Math.abs(place.top + place.height / 2 - drawn.top - drawn.height / 2)
        );
      })
    );
    expect(Math.max(...off)).toBeLessThanOrEqual(1);
  });

  test('B4: an icon that draws nothing leaves room for the spinner beside the text', async ({ page }) => {
    const [spinner, text] = await page.getByTestId('empty-icon').evaluate((one) => [
      one.querySelector('.ads-btn-loading-icon')!.getBoundingClientRect().right,
      one.querySelector('.ads-btn-content')!.getBoundingClientRect().left
    ]);
    expect(spinner).toBeLessThanOrEqual(text!);
  });

  test('B3: the own loading icon is drawn as it is: no ring, no turning, its own size', async ({ page }) => {
    const place = page.getByTestId('custom').locator('.ads-btn-loading-icon');
    await expect(place).toBeVisible();
    await expect(place).toHaveCSS('border-top-width', '0px');
    await expect(place).toHaveCSS('animation-name', 'none');
    const box = await place.locator('svg').boundingBox();
    expect(box!.width).toBe(20);
  });

  test('B1: focus() moves the keyboard focus to the button', async ({ page }) => {
    await page.getByTestId('focus').click();
    await expect(page.getByTestId('field')).toBeFocused();
  });
});

test.describe('Button: forced colors and touch', () => {
  test('forced colors: the ring of the spinner keeps its open side, a disabled link is told apart from a live one', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    await page.goto('/');
    const ring = page.getByTestId('loading').locator('.ads-btn-loading-icon');
    await expect(ring).toBeVisible();
    expect(TRANSPARENT).toContain(await computed(ring, 'border-top-color'));
    expect(TRANSPARENT).not.toContain(await computed(ring, 'border-left-color'));
    const live = await computed(page.getByTestId('default'), 'color');
    await expect(page.getByTestId('anchor-disabled')).not.toHaveCSS('color', live);
    await expect(page.getByTestId('disabled')).not.toHaveCSS('color', live);
  });

  test.describe('touch', () => {
    test.use({ hasTouch: true });

    test('touch: one tap starts the action once, a tap on a loading button does nothing', async ({ page }) => {
      await page.goto('/#button');
      const count = page.getByTestId('taps');
      await page.getByTestId('tap').tap();
      await expect(count).toHaveText('1');
      await expect(page.getByTestId('tap')).toHaveAttribute('aria-busy', 'true');
      await page.getByTestId('tap').tap({ force: true });
      await expect(count).toHaveText('1');
    });
  });
});

test.describe('Button: color and variant', () => {
  const COLORS = ['default', 'primary', 'danger', 'pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime'];
  const VARIANTS = ['solid', 'outlined', 'dashed', 'filled', 'text', 'link'];
  const GHOSTS = ['solid-ghost', 'outlined-ghost', 'dashed-ghost'];

  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#button-colors');
    await page.getByTestId('lime-link').waitFor();
  });

  const paint = async (page: Page, id: string) => {
    const [text, fill, border] = await Promise.all(['color', 'background-color', 'border-top-color'].map((name) => computed(page.getByTestId(id), name)));
    return { text, fill, border };
  };

  for (const theme of ['light', 'dark'] as const) {
    test(`B11: every color, variant and ghost reaches 4.5:1 at rest, ${theme} theme`, async ({ page }) => {
      await page.evaluate((value) => void (document.documentElement.dataset.theme = value), theme);
      await installContrastHelpers(page);
      const ids = COLORS.flatMap((color) => [...VARIANTS, ...GHOSTS].map((variant) => `${color}-${variant}`));
      const low = await page.evaluate((all) => {
        const contrast = (window as unknown as { __contrast(e: Element): number }).__contrast;
        return all.map((id) => [id, contrast(document.querySelector(`[data-testid="${id}"]`)!)] as const).filter(([, value]) => !(value >= 4.5));
      }, ids);
      expect(low).toEqual([]);
    });
  }

  test('B9, B10: each variant paints its part of the palette, at rest, under the pointer and pressed', async ({ page }) => {
    const token = (part: string) => resolveToken(page, 'color', `--ads-button-green-${part}`);
    const clear = 'rgba(0, 0, 0, 0)';
    const container = await resolveToken(page, 'color', '--ads-color-bg-container');
    const [onSolid, text, textHover, textActive] = await Promise.all(['solid-color', 'text', 'text-hover', 'text-active'].map(token));
    const [solid, solidHover, solidActive, bg, bgHover, bgActive] = await Promise.all(['solid', 'solid-hover', 'solid-active', 'bg', 'bg-hover', 'bg-active'].map(token));
    const texts = [text, textHover, textActive];
    const three = (fills: string[], colors: string[], borders = [clear, clear, clear]) => fills.map((fill, i) => ({ text: colors[i], fill, border: borders[i] }));
    const expected = {
      solid: three([solid, solidHover, solidActive], [onSolid, onSolid, onSolid]),
      outlined: three([container, container, container], texts, texts),
      dashed: three([container, container, container], texts, texts),
      filled: three([bg, bgHover, bgActive], [text, text, text]),
      text: three([clear, bg, bgActive], texts),
      link: three([clear, clear, clear], texts),
      'solid-ghost': three([clear, clear, clear], texts, texts),
      'outlined-ghost': three([clear, clear, clear], texts, texts)
    };
    for (const [variant, states] of Object.entries(expected)) {
      const id = `green-${variant}`;
      await page.mouse.move(0, 0);
      await expect.poll(() => paint(page, id), `${id} at rest`).toEqual(states[0]);
      await page.getByTestId(id).hover();
      await expect.poll(() => paint(page, id), `${id} under the pointer`).toEqual(states[1]);
      await page.mouse.down();
      await expect.poll(() => paint(page, id), `${id} pressed`).toEqual(states[2]);
      await page.mouse.up();
    }
    expect(await computed(page.getByTestId('green-dashed'), 'border-top-style')).toBe('dashed');
  });

  test('Q2: the border of a danger button is red at rest', async ({ page }) => {
    const danger = await resolveToken(page, 'color', '--ads-color-danger-text');
    for (const id of ['danger-outlined', 'danger-dashed']) expect(await computed(page.getByTestId(id), 'border-top-color'), id).toBe(danger);
    expect(await computed(page.getByTestId('default-outlined'), 'border-top-color')).toBe(await resolveToken(page, 'color', '--ads-color-border'));
  });

  test('B12: the text color of the application holds in every state, a disabled button stays gray', async ({ page }) => {
    const color = (id: string) => computed(page.getByTestId(id), 'color');
    const states = async (id: string) => {
      await page.mouse.move(0, 0);
      const found = [await color(id)];
      await page.getByTestId(id).hover();
      found.push(await color(id));
      await page.mouse.down();
      found.push(await color(id));
      await page.mouse.up();
      return found;
    };
    expect(await states('one')).toEqual(['rgb(1, 2, 3)', 'rgb(1, 2, 3)', 'rgb(1, 2, 3)']);
    expect(await states('three')).toEqual(['rgb(1, 2, 3)', 'rgb(4, 5, 6)', 'rgb(7, 8, 9)']);
    expect(await color('off')).toBe(await resolveToken(page, 'color', '--ads-color-text-disabled'));
  });

  test('a disabled button has the disabled look in every variant', async ({ page }) => {
    const gray = await resolveToken(page, 'color', '--ads-color-text-disabled');
    const fill = await resolveToken(page, 'color', '--ads-color-bg-container-disabled');
    for (const variant of VARIANTS) {
      const flat = variant === 'text' || variant === 'link';
      const { text, fill: found } = await paint(page, `disabled-${variant}`);
      expect([text, found], variant).toEqual([gray, flat ? 'rgba(0, 0, 0, 0)' : fill]);
    }
  });
});
