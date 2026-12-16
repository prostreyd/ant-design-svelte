import { render } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Badge from '../src/lib/Badge/Badge.svelte';
import BadgeRibbon from '../src/lib/Badge/BadgeRibbon.svelte';
import { fillStyle, resolveBadgeColor, textOn } from '../src/lib/Badge/colors';
import { cellsOf, numberOf, shownText } from '../src/lib/Badge/number';
import { Badge as Exported, BadgeRibbon as ExportedRibbon } from '../src/lib/index';
import { PRESET_COLORS } from '../src/lib/internal/presetColors';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const child = raw('<i data-testid="child">Inbox</i>');
const find = (selector: string) => document.querySelector(selector) as HTMLElement | null;
const root = () => find('.ads-badge')!;
const mark = () => find('.ads-badge-indicator');
const spoken = () => find('.ads-badge-spoken')?.textContent;
const badge = (props: Record<string, unknown>) => render(Badge, { props: props as never });
const ribbon = (props: Record<string, unknown>) => render(BadgeRibbon, { props: props as never });

const AXE_OPTIONS = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
  rules: { 'color-contrast': { enabled: false } }
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('Badge: B1 the element', () => {
  it('B1: both components are exported', () => {
    expect(Exported).toBe(Badge);
    expect(ExportedRibbon).toBe(BadgeRibbon);
  });

  it('B1: with children, a span around them and the mark', () => {
    badge({ count: 5, children: child });
    expect(root().tagName).toBe('SPAN');
    expect(root()).toHaveClass('ads-badge-wrapper');
    expect(root()).not.toHaveAttribute('role');
    expect(root()).toContainElement(find('[data-testid="child"]'));
    expect(mark()).toHaveTextContent(/^5$/);
  });

  it('B1: without children it stands alone', () => {
    badge({ count: 5 });
    expect(root()).toHaveClass('ads-badge-alone');
    expect(root()).not.toHaveClass('ads-badge-wrapper');
  });

  it('B1: nothing to show draws no mark and no empty element', () => {
    badge({ children: child });
    expect(mark()).toBeNull();
    expect(root().children).toHaveLength(1);
  });

  it('B1: other attributes reach the root', () => {
    badge({ count: 5, id: 'x', 'data-a': '1' });
    expect(root()).toHaveAttribute('id', 'x');
    expect(root()).toHaveAttribute('data-a', '1');
  });

  it('classNames and styles address root and indicator; class and style go to the root', () => {
    badge({
      count: 5,
      color: 'red',
      class: 'own',
      style: 'margin: 1px',
      classNames: { root: 'r', indicator: 'i' },
      styles: { root: { margin: '2px' }, indicator: { color: 'rgb(1, 2, 3)' } }
    });
    expect(root()).toHaveClass('own', 'r');
    expect(root().style.margin).toBe('2px');
    expect(mark()).toHaveClass('i');
    expect(mark()!.style.color).toBe('rgb(1, 2, 3)');
  });
});

describe('Badge: B2 and B3 the number', () => {
  it('B2: zero is hidden, showZero shows it', async () => {
    const view = badge({ count: 0 });
    expect(mark()).toBeNull();
    await view.rerender({ count: 0, showZero: true } as never);
    expect(mark()).toHaveTextContent(/^0$/);
  });

  it('B2: zero is hidden with a color, with a status and as a string', () => {
    for (const props of [{ color: 'red' }, { color: '#f50' }, { status: 'success', text: 'ok' }, { dot: true }]) {
      for (const count of [0, '0']) {
        const view = badge({ ...props, count });
        expect(mark(), JSON.stringify(props)).toBeNull();
        view.unmount();
      }
    }
  });

  it('B2: a negative number is shown', () => {
    badge({ count: -5 });
    expect(mark()).toHaveTextContent(/^-5$/);
  });

  it('B2: an empty string and no count show nothing; NaN is shown as it is', () => {
    const view = badge({ count: '' });
    expect(mark()).toBeNull();
    view.unmount();
    badge({ count: NaN });
    expect(mark()).toHaveTextContent('NaN');
  });

  it('B2: only spaces are nothing too', () => {
    badge({ count: '  ' });
    expect(mark()).toBeNull();
    expect(spoken()).toBeUndefined();
  });

  it('B3: over overflowCount, `<overflowCount>+`', () => {
    expect(shownText(99, 99)).toBe('99');
    expect(shownText(100, 99)).toBe('99+');
    expect(shownText(1000, 999)).toBe('999+');
    expect(shownText('100', 99)).toBe('99+');
    expect(shownText('new', 99)).toBe('new');
    badge({ count: 11, overflowCount: 10 });
    expect(mark()).toHaveTextContent(/^10\+$/);
  });

  it('B3: a string of digits counts as a number, any other does not', () => {
    expect(numberOf('12')).toBe(12);
    expect(numberOf(' -1.5 ')).toBe(-1.5);
    expect(numberOf('12a')).toBeNull();
    expect(numberOf('')).toBeNull();
    expect(numberOf(NaN)).toBeNull();
  });

  it('a snippet replaces the mark, has no tooltip and stays visible to a screen reader', () => {
    badge({ count: raw('<b>icon</b>'), children: child });
    expect(mark()).toHaveClass('ads-badge-custom');
    expect(mark()).toHaveTextContent('icon');
    expect(mark()).not.toHaveAttribute('title');
    expect(mark()).not.toHaveAttribute('aria-hidden');
    expect(spoken()).toBeUndefined();
  });

  it('two characters or more make the mark wide, one keeps it round', async () => {
    const view = badge({ count: 9 });
    expect(mark()).not.toHaveClass('ads-badge-wide');
    await view.rerender({ count: 10 } as never);
    expect(mark()).toHaveClass('ads-badge-wide');
  });
});

describe('Badge: B4 to B6 the dot, the status and the color', () => {
  it('B4: dot wins over the number, also for a shown zero', () => {
    const view = badge({ dot: true, count: 5 });
    expect(mark()).toHaveClass('ads-badge-dot');
    expect(mark()).toHaveTextContent('');
    view.unmount();
    badge({ dot: true, count: 0, showZero: true });
    expect(mark()).toHaveClass('ads-badge-dot');
  });

  it('B5: a status is a dot in its color with the text after it', () => {
    for (const status of ['success', 'processing', 'default', 'error', 'warning']) {
      const view = badge({ status, text: 'Ready' });
      expect(mark()).toHaveClass('ads-badge-dot');
      expect(mark()!.style.getPropertyValue('--_bg')).toBe(`var(--ads-badge-status-${status})`);
      expect(mark()!.classList.contains('ads-badge-processing')).toBe(status === 'processing');
      expect(find('.ads-badge-text')).toHaveTextContent('Ready');
      view.unmount();
    }
  });

  it('B5: the text can be a snippet; without a text there is no empty element', () => {
    const view = badge({ status: 'error', text: raw('<b>Down</b>') });
    expect(find('.ads-badge-text b')).toHaveTextContent('Down');
    view.unmount();
    badge({ status: 'error' });
    expect(find('.ads-badge-text')).toBeNull();
  });

  it('B5: with children the text is not drawn', () => {
    badge({ status: 'error', text: 'Down', children: child });
    expect(mark()).toHaveClass('ads-badge-dot');
    expect(find('.ads-badge-text')).toBeNull();
  });

  it('B5: a color without a count is a dot', () => {
    badge({ color: 'lime', text: 'lime' });
    expect(mark()).toHaveClass('ads-badge-dot');
    expect(mark()!.style.getPropertyValue('--_bg')).toBe('var(--ads-tooltip-preset-lime)');
  });

  it('B6: the color wins over the status, and processing still pulses', () => {
    badge({ status: 'processing', color: 'green' });
    expect(mark()!.style.getPropertyValue('--_bg')).toBe('var(--ads-tooltip-preset-green)');
    expect(mark()).toHaveClass('ads-badge-processing');
  });

  it('B6: a status does not recolor a number', () => {
    badge({ status: 'success', count: 5 });
    expect(mark()!.getAttribute('style')).toBeNull();
  });
});

describe('Badge: Q1 the text on the fill', () => {
  it('a preset reads its fill and its text from tokens', () => {
    for (const name of PRESET_COLORS) {
      const view = badge({ count: 5, color: name });
      expect(mark()!.style.getPropertyValue('--_bg')).toBe(`var(--ads-tooltip-preset-${name})`);
      expect(mark()!.style.getPropertyValue('--_text')).toBe(`var(--ads-badge-${name}-text)`);
      view.unmount();
    }
  });

  it('white, black below 3:1, and a token of the theme in between', () => {
    expect(textOn('rgb(0, 0, 0)')).toBe('#ffffff');
    expect(textOn('rgb(250, 219, 20)')).toBe('#000000');
    expect(textOn('rgb(255, 77, 79)')).toBe('var(--ads-badge-mid-text)');
    expect(textOn('oklch(0.7 0.1 200)')).toBeNull();
  });

  it('a CSS color is the fill, and its text is found from what the browser painted', async () => {
    const view = badge({ count: 5, color: 'rgb(250, 219, 20)' });
    expect(mark()!.style.backgroundColor).toBe('rgb(250, 219, 20)');
    expect(mark()!.style.getPropertyValue('--_text')).toBe('#000000');
    await view.rerender({ count: 5, color: 'rgb(20, 20, 120)' } as never);
    expect(mark()!.style.getPropertyValue('--_text')).toBe('#ffffff');
    await view.rerender({ count: 5, color: undefined } as never);
    expect(mark()!.style.getPropertyValue('--_text')).toBe('');
  });

  it('a color that cannot be read keeps the text of the theme; an unknown one the default look', () => {
    expect(fillStyle({ kind: 'custom', value: 'x' }, null)).toBe('--_bg: x; background-color: x');
    expect(fillStyle(null, null)).toBeUndefined();
    expect(resolveBadgeColor(undefined)).toBeNull();
    // The fill would take the color of the text on it: the digits would not be seen.
    for (const color of ['currentColor', 'currentcolor']) expect(resolveBadgeColor(color), color).toBeNull();
    // Nor would they on a fill that is not there.
    for (const color of ['transparent', ' Transparent ']) expect(resolveBadgeColor(color), color).toBeNull();
    badge({ count: 5, color: 'not-a-color' });
    expect(mark()!.getAttribute('style')).toBeNull();
  });
});

describe('Badge: B7, B8 and B11 the options', () => {
  it('B7: offset moves the mark of an element: numbers are pixels, strings keep their unit', async () => {
    const view = badge({ count: 5, offset: [10, '20%'], children: child });
    expect(find('.ads-badge-place')!.getAttribute('style')).toMatch(/^inset-inline-end: calc\(-(1 \* )?10px\); top: 20%;?$/);
    await view.rerender({ count: 5, offset: ['1em', -4], children: child } as never);
    expect(find('.ads-badge-place')!.getAttribute('style')).toMatch(/^inset-inline-end: calc\(-(1 \* )?1em\); top: -4px;?$/);
  });

  it('B7: alone, offset does nothing', () => {
    badge({ count: 5, offset: [10, 10] });
    expect(find('.ads-badge-place')!.getAttribute('style')).toBeNull();
  });

  it('B8: small is a class of the number only', () => {
    const view = badge({ count: 5, size: 'small' });
    expect(mark()).toHaveClass('ads-badge-small');
    view.unmount();
    badge({ dot: true, size: 'small' });
    expect(mark()).not.toHaveClass('ads-badge-small');
  });

  it('B11: a wrong size, status or placement throws', () => {
    expect(() => badge({ count: 5, size: 'huge' })).toThrow('Badge size must be one of: medium, small.');
    expect(() => badge({ status: 'ok' })).toThrow('Badge status must be one of');
    expect(() => ribbon({ text: 'x', placement: 'left' })).toThrow('BadgeRibbon placement must be one of: start, end.');
  });

  it('B11: in production each takes its default', () => {
    vi.stubEnv('NODE_ENV', 'production');
    const view = badge({ count: 5, size: 'huge' });
    expect(mark()).not.toHaveClass('ads-badge-small');
    view.unmount();
    badge({ status: 'ok' });
    expect(mark()!.style.getPropertyValue('--_bg')).toBe('var(--ads-badge-status-default)');
    ribbon({ text: 'x', placement: 'left' });
    expect(find('.ads-badge-ribbon-strip')).toHaveClass('ads-badge-ribbon-end');
  });
});

describe('Badge: B9 the title and the screen reader', () => {
  it('the number is hidden and read once, whole, also over the limit', () => {
    badge({ count: 100 });
    expect(mark()).toHaveAttribute('aria-hidden', 'true');
    expect(mark()).toHaveAttribute('title', '100');
    expect(spoken()).toBe('100');
  });

  it('a title is the tooltip and is read instead of the number', () => {
    badge({ count: 5, title: '5 unread messages' });
    expect(mark()).toHaveAttribute('title', '5 unread messages');
    expect(spoken()).toBe('5 unread messages');
  });

  it('null, false and an empty title remove the tooltip, and the number is still read', () => {
    for (const title of [null, false, '']) {
      const view = badge({ count: 5, title });
      expect(mark()).not.toHaveAttribute('title');
      expect(spoken()).toBe('5');
      view.unmount();
    }
  });

  it('a dot says nothing until it has a title', async () => {
    const view = badge({ dot: true, children: child });
    expect(spoken()).toBeUndefined();
    expect(mark()).not.toHaveAttribute('title');
    await view.rerender({ dot: true, title: 'New', children: child } as never);
    expect(spoken()).toBe('New');
    expect(mark()).toHaveAttribute('title', 'New');
  });

  it('a hidden mark is not read, title or not', () => {
    badge({ count: 0, title: 'No messages' });
    expect(spoken()).toBeUndefined();
  });

  it('there is no live region', () => {
    badge({ count: 5 });
    expect(root().querySelector('[aria-live], [role="status"]')).toBeNull();
  });

  it('axe: number, dot, status, snippet, in a link, and the ribbon', async () => {
    badge({ count: 5, children: child });
    badge({ dot: true, title: 'New', children: child });
    badge({ status: 'success', text: 'Ready' });
    badge({ count: raw('<b>icon</b>') });
    ribbon({ text: 'New', children: raw('<p>Card</p>') });
    const result = await axe.run(document.body, AXE_OPTIONS);
    expect(result.violations).toEqual([]);
  });
});

describe('Badge: B9 a title of nothing to read', () => {
  it.each(['', '   ', '\n\t'])('%j removes the tooltip, and the number is still read', (title) => {
    badge({ count: 5, title });
    expect(mark()).not.toHaveAttribute('title');
    expect(find('.ads-badge-spoken')).toHaveTextContent('5');
  });

  it('on a dot it says nothing', () => {
    badge({ dot: true, title: '   ' });
    expect(mark()).not.toHaveAttribute('title');
    expect(find('.ads-badge-spoken')).toBeNull();
  });
});

describe('Badge: B10 the change of the number', () => {
  const rolled = (previous: string | null, next: string) => cellsOf(previous, next).map((cell) => [cell.from, cell.char, cell.up]);

  it('nothing rolls on the first render', () => {
    expect(rolled(null, '12')).toEqual([[undefined, '1', false], [undefined, '2', false]]);
    badge({ count: 12 });
    expect(mark()!.querySelector('[data-from]')).toBeNull();
    expect(mark()).not.toHaveClass('ads-badge-enter');
  });

  it('only the digits that differ roll, place by place, in the direction of the change', () => {
    expect(rolled('12', '13')).toEqual([[undefined, '1', true], ['2', '3', true]]);
    expect(rolled('20', '19')).toEqual([['2', '1', false], ['0', '9', false]]);
    expect(rolled('9', '10')).toEqual([[undefined, '1', true], ['9', '0', true]]);
    expect(rolled('100', '99')).toEqual([['0', '9', false], ['0', '9', false]]);
  });

  it('anything but two whole numbers just changes', () => {
    for (const [previous, next] of [['99', '99+'], ['99+', '98'], ['-1', '1'], ['a', 'b']]) {
      const cells = cellsOf(previous, next);
      expect(cells.every((cell) => cell.from === undefined), `${previous} ${next}`).toBe(true);
      // Only a whole number is taken apart.
      if (!/^\d+$/.test(next)) expect(cells.map((cell) => cell.char)).toEqual([next]);
    }
  });

  it('the new number alone is in the text, at once', async () => {
    const view = badge({ count: 5 });
    await view.rerender({ count: 6 } as never);
    expect(mark()!.textContent).toBe('6');
    expect(mark()!.querySelector('.ads-badge-char-up')).toHaveAttribute('data-from', '5');
    await view.rerender({ count: 4 } as never);
    expect(mark()!.textContent).toBe('4');
    expect(mark()!.querySelector('.ads-badge-char-down')).toHaveAttribute('data-from', '6');
  });

  it('a mark that comes after the first render grows; without an animation it leaves at once', async () => {
    const view = badge({ count: 0 });
    await view.rerender({ count: 1 } as never);
    expect(mark()).toHaveClass('ads-badge-enter');
    await view.rerender({ count: 0 } as never);
    expect(mark()).toBeNull();
  });

  it('a mark that leaves keeps its last number until the animation ends, and is not read', async () => {
    const real = window.getComputedStyle;
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
      const style = real(element, pseudo);
      return new Proxy(style, { get: (target, key) => (key === 'animationName' ? 'out' : Reflect.get(target, key)) });
    });
    const view = badge({ count: 1 });
    await view.rerender({ count: 0 } as never);
    expect(mark()).toHaveClass('ads-badge-leave');
    expect(mark()!.textContent).toBe('1');
    expect(spoken()).toBeUndefined();
    await view.rerender({ count: 2 } as never);
    expect(mark()).not.toHaveClass('ads-badge-leave');
    await view.rerender({ count: 0 } as never);
    mark()!.dispatchEvent(new Event('animationend'));
    await Promise.resolve();
    expect(mark()).toBeNull();
  });
});

describe('BadgeRibbon', () => {
  const strip = () => find('.ads-badge-ribbon-strip');

  it('R1: a div around the card, the ribbon at the end by default, or at the start', async () => {
    const view = ribbon({ text: 'New', id: 'r', children: child });
    const element = find('.ads-badge-ribbon')!;
    expect(element.tagName).toBe('DIV');
    expect(element).toHaveAttribute('id', 'r');
    expect(element).toContainElement(find('[data-testid="child"]'));
    expect(strip()).toHaveClass('ads-badge-ribbon-end');
    await view.rerender({ text: 'New', placement: 'start' } as never);
    expect(strip()).toHaveClass('ads-badge-ribbon-start');
  });

  it('R1: the text is a string or a snippet', () => {
    const view = ribbon({ text: 'New' });
    expect(find('.ads-badge-ribbon-content')!.textContent).toBe('New');
    view.unmount();
    ribbon({ text: raw('<b>Hot</b>') });
    expect(find('.ads-badge-ribbon-content b')).toHaveTextContent('Hot');
  });

  it('R3: without a text there is no ribbon', () => {
    ribbon({ children: child });
    expect(strip()).toBeNull();
    expect(find('[data-testid="child"]')).not.toBeNull();
  });

  it.each(['', '   ', '\n\t'])('R3: a text of nothing to read (%j) draws no ribbon either', (text) => {
    ribbon({ text, children: child });
    expect(strip()).toBeNull();
    expect(find('[data-testid="child"]')).not.toBeNull();
  });

  it('Q1: the colors follow the rule of the Badge', async () => {
    const view = ribbon({ text: 'New' });
    expect(strip()!.getAttribute('style')).toBeNull();
    await view.rerender({ text: 'New', color: 'gold' } as never);
    expect(strip()!.style.getPropertyValue('--_text')).toBe('var(--ads-badge-gold-text)');
    await view.rerender({ text: 'New', color: 'rgb(255, 255, 0)' } as never);
    expect(strip()!.style.getPropertyValue('--_text')).toBe('#000000');
  });

  it('classNames and styles address root, indicator and content', () => {
    ribbon({
      text: 'New',
      class: 'own',
      style: 'margin: 1px',
      classNames: { root: 'r', indicator: 'i', content: 'c' },
      styles: { root: { padding: '2px' }, indicator: { top: '3px' }, content: { color: 'rgb(1, 2, 3)' } }
    });
    expect(find('.ads-badge-ribbon')).toHaveClass('own', 'r');
    expect(find('.ads-badge-ribbon')!.style.margin).toBe('1px');
    expect(find('.ads-badge-ribbon')!.style.padding).toBe('2px');
    expect(strip()).toHaveClass('i');
    expect(strip()!.style.top).toBe('3px');
    expect(find('.ads-badge-ribbon-content')).toHaveClass('c');
    expect(find('.ads-badge-ribbon-content')!.style.color).toBe('rgb(1, 2, 3)');
  });

  it('classNames, class, style and styles that are empty add nothing', () => {
    ribbon({ text: 'New', class: '', style: '', classNames: {}, styles: {} });
    const element = find('.ads-badge-ribbon')!;
    const classes = element.className;
    expect(element.getAttribute('style')).toBeNull();
    expect(strip()!.getAttribute('style')).toBeNull();
    document.body.innerHTML = '';
    ribbon({ text: 'New', class: undefined, style: undefined, classNames: { root: '', indicator: undefined }, styles: { root: {}, content: { color: '' } } });
    expect(find('.ads-badge-ribbon')!.className).toBe(classes);
    expect(classes).not.toMatch(/undefined|null|  /);
    expect(find('.ads-badge-ribbon-content')!.getAttribute('style')).toBeNull();
  });

  it('class and classNames.root are both kept; styles.root wins over style, and the rest of style stays', () => {
    ribbon({ text: 'New', class: 'one two', classNames: { root: 'three' }, style: 'margin: 1px; padding: 1px;', styles: { root: { margin: '9px' } } });
    const element = find('.ads-badge-ribbon')!;
    expect(element).toHaveClass('ads-badge-ribbon', 'one', 'two', 'three');
    expect(element.style.margin).toBe('9px');
    expect(element.style.padding).toBe('1px');
  });

  it('styles.indicator wins over the fill of color', () => {
    ribbon({ text: 'New', color: 'rgb(0, 0, 0)', styles: { indicator: { 'background-color': 'rgb(1, 2, 3)' } } });
    expect(strip()!.style.backgroundColor).toBe('rgb(1, 2, 3)');
  });

  it('native attributes go to the root: data, aria, role, title and a handler', async () => {
    const onclick = vi.fn();
    ribbon({ text: 'New', 'data-kind': 'card', 'aria-label': 'Release', role: 'group', title: 'Tip', onclick, children: child });
    const element = find('.ads-badge-ribbon')!;
    expect(element).toHaveAttribute('data-kind', 'card');
    expect(element).toHaveAttribute('aria-label', 'Release');
    expect(element).toHaveAttribute('role', 'group');
    expect(element).toHaveAttribute('title', 'Tip');
    find('[data-testid="child"]')!.click();
    strip()!.click();
    expect(onclick).toHaveBeenCalledTimes(2);
  });

  it('a change of every option at once leaves nothing of the ones before', async () => {
    const view = ribbon({ text: 'New', color: 'gold', placement: 'start', class: 'a', classNames: { indicator: 'b' }, styles: { indicator: { top: '1px' } } });
    await view.rerender({ text: 'Old', color: undefined, placement: 'end', class: undefined, classNames: undefined, styles: undefined } as never);
    expect(find('.ads-badge-ribbon')).not.toHaveClass('a');
    expect(strip()).not.toHaveClass('b');
    expect(strip()).not.toHaveClass('ads-badge-ribbon-start');
    expect(strip()!.getAttribute('style')).toBeFalsy();
    expect(find('.ads-badge-ribbon-content')!.textContent).toBe('Old');
  });
});
