import { fireEvent, render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Tag from '../src/lib/Tag/Tag.svelte';
import { Tag as Exported } from '../src/lib/index';
import { TAG_COLOR_NAMES, resolveTagColor } from '../src/lib/Tag/colors';
import { contrastTextCss } from '../src/lib/internal/contrast';
import TagListHarness from './fixtures/TagListHarness.svelte';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const text = (value: string) => raw(`<span>${value}</span>`);
const root = () => document.querySelector('.ads-tag') as HTMLElement | null;
const part = (name: string) => document.querySelector(`.ads-tag-${name}`) as HTMLElement | null;
const closeButton = () => document.querySelector('.ads-tag-close') as HTMLButtonElement | null;
const appClasses = (element: Element | null) => [...(element?.classList ?? [])].filter((name) => name.startsWith('ads-'));

/** A browser without relative colors: it knows every color, and no `color(from …)`. */
const withoutRelativeColors = () => vi.stubGlobal('CSS', { supports: (_: string, value: string) => !value.includes('from') });

const AXE_OPTIONS = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
  rules: { 'color-contrast': { enabled: false } }
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('Tag: T1 the element', () => {
  it('T1: a span with the text, no role, the filled look', () => {
    render(Tag, { props: { children: text('Tag 1') } });
    expect(root()!.tagName).toBe('SPAN');
    expect(root()).not.toHaveAttribute('role');
    expect(appClasses(root())).toEqual(['ads-tag', 'ads-tag-filled']);
    expect(part('content')).toHaveTextContent('Tag 1');
  });

  it('T1: it is exported from the library', () => {
    expect(Exported).toBe(Tag);
  });

  it('T1: no children draws no content element', () => {
    render(Tag, { props: { closable: true } });
    expect(part('content')).toBeNull();
  });

  it('T1: other attributes reach the root', () => {
    render(Tag, { props: { children: text('x'), id: 'tag-id', title: 'hint', 'data-x': '1' } as never });
    expect(root()).toHaveAttribute('id', 'tag-id');
    expect(root()).toHaveAttribute('title', 'hint');
    expect(root()).toHaveAttribute('data-x', '1');
  });
});

describe('Tag: T2 color', () => {
  it('T2: every preset and status has its class and reads its five tokens', () => {
    for (const name of TAG_COLOR_NAMES) {
      const host = document.body.appendChild(document.createElement('div'));
      const app = mount(Tag, { target: host, props: { color: name, children: text(name) } });
      flushSync();
      const element = host.querySelector('.ads-tag') as HTMLElement;
      expect(element).toHaveClass(`ads-tag-${name}`);
      for (const token of ['bg', 'border', 'color', 'solid-bg', 'solid-color']) {
        expect(element.style.getPropertyValue(`--_${token}`)).toBe(`var(--ads-tag-${name}-${token})`);
      }
      unmount(app);
      host.remove();
    }
  });

  it('T2: the 13 presets and the 5 statuses', () => {
    expect(TAG_COLOR_NAMES).toHaveLength(18);
    expect(TAG_COLOR_NAMES).toEqual(expect.arrayContaining(['magenta', 'pink', 'yellow', 'success', 'processing', 'warning', 'error', 'default']));
  });

  it('T2: a colored tag is marked colored, the default one is not', () => {
    render(Tag, { props: { color: 'red', children: text('x') } });
    expect(root()).toHaveClass('ads-tag-colored');
    document.body.innerHTML = '';
    render(Tag, { props: { color: 'default', children: text('x') } });
    expect(root()).not.toHaveClass('ads-tag-colored');
  });

  it('T2: a CSS color is drawn by the tag itself: text, border and full fill in the color', () => {
    render(Tag, { props: { color: '#f50', children: text('x') } });
    const style = root()!.style;
    expect(style.getPropertyValue('--_color')).toBe('#f50');
    expect(style.getPropertyValue('--_border')).toBe('#f50');
    expect(style.getPropertyValue('--_solid-bg')).toBe('#f50');
    expect(root()).toHaveClass('ads-tag-colored');
    expect(root()!.className).not.toMatch(/ads-tag-#/);
  });

  it.each(['#f50', 'oklch(0.9 0.15 95)', 'var(--brand)'])('T2: the browser itself works out the light fill and the text for %s', async (color) => {
    vi.stubGlobal('CSS', { supports: () => true });
    const view = render(Tag, { props: { color, variant: 'solid', children: text('x') } });
    flushSync();
    expect(root()!.getAttribute('style')).toContain(`--_bg: rgb(from ${color} r g b / 0.1)`);
    expect(root()!.getAttribute('style')).toContain(`--_solid-color: ${contrastTextCss(color)}`);
    await view.rerender({ color: 'hsl(20, 100%, 50%)', variant: 'solid', children: text('x') });
    expect(root()!.getAttribute('style')).toContain('--_bg: rgb(from hsl(20, 100%, 50%) r g b / 0.1)');
    expect(root()!.getAttribute('style')).toContain(`--_solid-color: ${contrastTextCss('hsl(20, 100%, 50%)')}`);
  });

  it('T2: without relative colors a CSS color gets a light fill of a tenth of it and the text of more contrast on the full fill', () => {
    withoutRelativeColors();
    render(Tag, { props: { color: 'rgb(255, 85, 0)', variant: 'solid', children: text('x') } });
    flushSync();
    const style = root()!.style;
    expect(style.getPropertyValue('--_bg')).toBe('rgba(255, 85, 0, 0.1)');
    expect(style.getPropertyValue('--_solid-color')).toBe('#000000');
  });

  it('T2: without relative colors a dark CSS color gets white text on the full fill', () => {
    withoutRelativeColors();
    render(Tag, { props: { color: 'rgb(20, 20, 120)', variant: 'solid', children: text('x') } });
    flushSync();
    expect(root()!.style.getPropertyValue('--_solid-color')).toBe('#ffffff');
  });

  it('T2: without relative colors a color written in a form that cannot be read (oklch) keeps the color, without a light fill', () => {
    withoutRelativeColors();
    const real = window.getComputedStyle;
    const spy = vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
      const style = real(element, pseudo);
      return new Proxy(style, {
        get: (target, key) =>
          key === 'getPropertyValue'
            ? (name: string) => (name === 'text-decoration-color' ? 'oklch(0.7 0.1 200)' : target.getPropertyValue(name))
            : Reflect.get(target, key)
      });
    });
    try {
      render(Tag, { props: { color: '#08979c', variant: 'solid', children: text('x') } });
      flushSync();
      expect(root()!.style.getPropertyValue('--_color')).toBe('#08979c');
      expect(root()!.style.getPropertyValue('--_bg')).toBe('transparent');
      expect(root()!.style.getPropertyValue('--_solid-color')).toBe('');
    } finally {
      spy.mockRestore();
    }
  });

  it('T2: a color the browser does not know keeps the default look, without an error', () => {
    render(Tag, { props: { color: 'not-a-color', children: text('x') } });
    expect(root()!.getAttribute('style')).toBeNull();
    expect(root()).not.toHaveClass('ads-tag-colored');
  });

  it('T2: the color is resolved by kind', () => {
    expect(resolveTagColor(undefined)).toEqual({ kind: 'none' });
    expect(resolveTagColor('')).toEqual({ kind: 'none' });
    expect(resolveTagColor('gold')).toEqual({ kind: 'named', name: 'gold' });
    expect(resolveTagColor('warning')).toEqual({ kind: 'named', name: 'warning' });
    expect(resolveTagColor('#108ee9')).toEqual({ kind: 'custom', value: '#108ee9' });
  });

  it.each(['transparent', ' Transparent ', 'currentColor', 'inherit', ' Initial', 'unset', 'revert', 'revert-layer'])('T2: %s leaves the default colors, as no text could be read on it', (color) => {
    expect(resolveTagColor(color)).toEqual({ kind: 'none' });
  });

  it('T2: a change of color is followed', async () => {
    const view = render(Tag, { props: { color: 'red', children: text('x') } });
    await view.rerender({ color: 'blue', children: text('x') });
    expect(root()).toHaveClass('ads-tag-blue');
    expect(root()).not.toHaveClass('ads-tag-red');
  });
});

describe('Tag: T3 variant', () => {
  for (const variant of ['filled', 'solid', 'outlined'] as const) {
    it(`T3: ${variant} sets its class`, () => {
      render(Tag, { props: { variant, children: text('x') } });
      expect(root()).toHaveClass(`ads-tag-${variant}`);
    });
  }

  it('T3: a wrong variant throws outside production', () => {
    expect(() => render(Tag, { props: { variant: 'dashed' as never, children: text('x') } })).toThrow(/variant/);
  });

  it('T3: a wrong variant is filled in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Tag, { props: { variant: 'dashed' as never, children: text('x') } });
    expect(root()).toHaveClass('ads-tag-filled');
  });
});

describe('Tag: T4 icon', () => {
  it('T4: the icon comes before the text', () => {
    render(Tag, { props: { icon: raw('<svg data-icon></svg>'), children: text('Twitter') } });
    expect([...root()!.children].map((child) => appClasses(child)[0])).toEqual(['ads-tag-icon', 'ads-tag-content']);
    expect(part('icon')!.querySelector('[data-icon]')).not.toBeNull();
  });
});

describe('Tag: T5 when the close button is shown', () => {
  const cases: Array<[string, Record<string, unknown>, boolean]> = [
    ['nothing', {}, false],
    ['closable', { closable: true }, true],
    ['closable false', { closable: false }, false],
    ['closable as an object', { closable: {} }, true],
    ['closeIcon true', { closeIcon: true }, true],
    ['closeIcon a snippet', { closeIcon: raw('<b>x</b>') }, true],
    ['closable and closeIcon false', { closable: true, closeIcon: false }, false],
    ['closable and closeIcon null', { closable: true, closeIcon: null }, false]
  ];
  for (const [name, props, shown] of cases) {
    it(`T5: ${name} → ${shown ? 'shown' : 'hidden'}`, () => {
      render(Tag, { props: { ...props, children: text('x') } });
      expect(closeButton() !== null).toBe(shown);
    });
  }

  it('T5: the default cross is the shared close icon', () => {
    render(Tag, { props: { closable: true, children: text('x') } });
    expect(closeButton()!.querySelector('svg.ads-icon-close')).not.toBeNull();
  });

  it('T5: a closeIcon snippet replaces the cross', () => {
    render(Tag, { props: { closeIcon: raw('<b class="mine">x</b>'), children: text('x') } });
    expect(closeButton()!.querySelector('.mine')).not.toBeNull();
    expect(closeButton()!.querySelector('svg')).toBeNull();
  });

  it('T5: the icon of the closable object wins over closeIcon', () => {
    render(Tag, { props: { closable: { closeIcon: raw('<i class="a">a</i>') }, closeIcon: raw('<i class="b">b</i>'), children: text('x') } });
    expect(closeButton()!.querySelector('.a')).not.toBeNull();
    expect(closeButton()!.querySelector('.b')).toBeNull();
  });
});

describe('Tag: T6 the close button', () => {
  it('T6: a button of type button named Close, after the text', () => {
    render(Tag, { props: { closable: true, children: text('x') } });
    expect(closeButton()!.tagName).toBe('BUTTON');
    expect(closeButton()).toHaveAttribute('type', 'button');
    expect(closeButton()).toHaveAccessibleName('Close');
    expect(root()!.lastElementChild).toBe(closeButton());
  });

  it('T6: the closable object names it', () => {
    render(Tag, { props: { closable: { 'aria-label': 'Remove Tag 1' }, children: text('x') } });
    expect(closeButton()).toHaveAccessibleName('Remove Tag 1');
  });

  it('T6: the closable object disables it', async () => {
    const onclose = vi.fn();
    render(Tag, { props: { closable: { disabled: true }, onclose, children: text('x') } });
    expect(closeButton()).toBeDisabled();
    await userEvent.click(closeButton()!);
    expect(onclose).not.toHaveBeenCalled();
    expect(root()).not.toBeNull();
  });

  it('T6: Tab reaches it, Enter and Space close', async () => {
    for (const key of ['{Enter}', ' ']) {
      document.body.innerHTML = '';
      const onclose = vi.fn();
      render(Tag, { props: { closable: true, onclose, children: text('x') } });
      await userEvent.tab();
      expect(closeButton()).toHaveFocus();
      await userEvent.keyboard(key);
      expect(onclose).toHaveBeenCalledTimes(1);
      expect(root()).toBeNull();
    }
  });
});

describe('Tag: T7 onclose', () => {
  it('T7: a press calls onclose once with the event and removes the tag', async () => {
    const onclose = vi.fn();
    render(Tag, { props: { closable: true, onclose, children: text('x') } });
    await userEvent.click(closeButton()!);
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(onclose.mock.calls[0][0]).toBeInstanceOf(MouseEvent);
    expect(root()).toBeNull();
  });

  it('T7: preventDefault keeps the tag', async () => {
    const onclose = vi.fn((event: MouseEvent) => event.preventDefault());
    render(Tag, { props: { closable: true, onclose, children: text('Prevent Default') } });
    await userEvent.click(closeButton()!);
    await userEvent.click(closeButton()!);
    expect(onclose).toHaveBeenCalledTimes(2);
    expect(root()).not.toBeNull();
  });

  it('T7: without onclose the tag still removes itself', async () => {
    render(Tag, { props: { closable: true, children: text('x') } });
    await userEvent.click(closeButton()!);
    expect(root()).toBeNull();
  });

  it.each(['key', 'prevent'] as const)('T7: a closed tag of a list takes only its own item away (%s)', async (mode) => {
    render(TagListHarness, { props: { mode } });
    const names = () => [...document.querySelectorAll('.ads-tag')].map((tag) => tag.textContent!.trim());
    await userEvent.click(closeButton()!);
    expect(document.querySelector('output')).toHaveTextContent('B,C');
    expect(names()).toEqual(['B', 'C']);
    await userEvent.click(closeButton()!);
    expect(names()).toEqual(['C']);
  });

  it('T7: the press does not reach a click handler of the tag', async () => {
    const onclick = vi.fn();
    render(Tag, { props: { closable: true, onclick, children: text('x') } as never });
    await userEvent.click(closeButton()!);
    expect(onclick).not.toHaveBeenCalled();
  });
});

describe('Tag: T8 disabled', () => {
  it('T8: the tag is marked and its close button is disabled', async () => {
    const onclose = vi.fn();
    render(Tag, { props: { disabled: true, closable: true, onclose, children: text('x') } });
    expect(root()).toHaveClass('ads-tag-disabled');
    expect(closeButton()).toBeDisabled();
    await fireEvent.click(closeButton()!);
    expect(onclose).not.toHaveBeenCalled();
  });

  it('T8: a disabled link has no address, says it is disabled, and is still a link', () => {
    render(Tag, { props: { disabled: true, href: '/x', target: '_blank', children: text('Link') } });
    expect(root()!.tagName).toBe('A');
    expect(root()).not.toHaveAttribute('href');
    expect(root()).not.toHaveAttribute('target');
    expect(root()).toHaveAttribute('role', 'link');
    expect(root()).toHaveAttribute('aria-disabled', 'true');
  });
});

describe('Tag: T9 href', () => {
  it('T9: href makes the tag a link with its target', () => {
    render(Tag, { props: { href: 'https://example.com', target: '_blank', children: text('Link') } });
    expect(root()!.tagName).toBe('A');
    expect(root()).toHaveAttribute('href', 'https://example.com');
    expect(root()).toHaveAttribute('target', '_blank');
    expect(root()).not.toHaveAttribute('role');
  });

  it('T9: target alone does nothing', () => {
    render(Tag, { props: { target: '_blank', children: text('x') } });
    expect(root()!.tagName).toBe('SPAN');
    expect(root()).not.toHaveAttribute('target');
  });

  it('T9: with a close button the root stays a span and the link holds the icon and the text', () => {
    render(Tag, { props: { href: '/x', closable: true, icon: raw('<i>i</i>'), children: text('Link') } });
    expect(root()!.tagName).toBe('SPAN');
    const link = root()!.querySelector('a.ads-tag-link') as HTMLAnchorElement;
    expect(link).toHaveAttribute('href', '/x');
    expect(link.querySelector('.ads-tag-icon')).not.toBeNull();
    expect(link.querySelector('.ads-tag-content')).toHaveTextContent('Link');
    expect(link.querySelector('button')).toBeNull();
    expect(closeButton()!.parentElement).toBe(root());
  });

  it('T9: a disabled link inside a closable tag has no address', () => {
    render(Tag, { props: { href: '/x', closable: true, disabled: true, children: text('Link') } });
    const link = root()!.querySelector('a.ads-tag-link') as HTMLAnchorElement;
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
  });
});

describe('Tag: T10 classNames, styles, class, style', () => {
  it('T10: each part takes its class and style, after the class and style of the root', () => {
    render(Tag, {
      props: {
        icon: raw('<i>i</i>'),
        closable: true,
        class: 'mine',
        style: 'margin: 1px',
        classNames: { root: 'r', icon: 'i', content: 'c', close: 'x' },
        styles: { root: { padding: '2px' }, icon: { color: 'red' }, content: { color: 'blue' }, close: { color: 'green' } },
        children: text('x')
      }
    });
    expect(root()).toHaveClass('ads-tag', 'mine', 'r');
    expect(root()!.style.margin).toBe('1px');
    expect(root()!.style.padding).toBe('2px');
    expect(part('icon')).toHaveClass('i');
    expect(part('icon')!.style.color).toBe('red');
    expect(part('content')).toHaveClass('c');
    expect(part('content')!.style.color).toBe('blue');
    expect(closeButton()).toHaveClass('x');
    expect(closeButton()!.style.color).toBe('green');
  });

  it('T10: the style of the root comes after the color, so it can change it', () => {
    render(Tag, { props: { color: 'red', style: '--_bg: pink', children: text('x') } });
    expect(root()!.style.getPropertyValue('--_bg')).toBe('pink');
    expect(root()!.style.getPropertyValue('--_color')).toBe('var(--ads-tag-red-color)');
  });
});

describe('Tag: accessibility', () => {
  const scenes: Array<[string, Record<string, unknown>]> = [
    ['plain', {}],
    ['closable', { closable: true }],
    ['link', { href: '/x' }],
    ['closable link', { href: '/x', closable: true }],
    ['disabled closable link', { href: '/x', closable: true, disabled: true }],
    ['icon and color', { icon: raw('<svg aria-hidden="true"></svg>'), color: 'success', variant: 'solid' }]
  ];
  for (const [name, props] of scenes) {
    it(`A1: axe finds nothing: ${name}`, async () => {
      const view = render(Tag, { props: { ...props, children: text('Tag') } });
      const result = await axe.run(view.container, AXE_OPTIONS);
      expect(result.violations).toEqual([]);
    });
  }
});
