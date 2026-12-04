import { render } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet, mount, unmount, flushSync, type Snippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Empty from '../src/lib/Empty/Empty.svelte';
import { Empty as Exported } from '../src/lib/index';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const root = (host: ParentNode = document) => host.querySelector('.ads-empty') as HTMLElement;
const part = (name: string, host: ParentNode = document) => host.querySelector(`.ads-empty-${name}`) as HTMLElement | null;
const picture = (host: ParentNode = document) => host.querySelector('.ads-empty-image > *') as Element | null;
const drawing = () => document.querySelector('.ads-empty-image > svg') as SVGElement | null;
const img = () => document.querySelector('.ads-empty-image > img') as HTMLImageElement | null;
/** The component's own classes; Svelte adds a generated scoping class that tests ignore. */
const appClasses = (element: Element | null) => [...(element?.classList ?? [])].filter((name) => name.startsWith('ads-'));
const parts = () => [...root().children].map((child) => appClasses(child)[0]);

const AXE_OPTIONS = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
  rules: { 'color-contrast': { enabled: false } }
};

describe('Empty: with no props', () => {
  it('R1: the default picture and the text "No data", in that order', () => {
    render(Empty);
    expect(root().tagName).toBe('DIV');
    expect(parts()).toEqual(['ads-empty-image', 'ads-empty-description']);
    expect(appClasses(drawing())).toEqual(['ads-empty-image-default']);
    expect(part('description')).toHaveTextContent('No data');
    expect(root().textContent!.trim()).toBe('No data');
  });

  it('R1: it is exported from the library', () => {
    expect(Exported).toBe(Empty);
  });
});

describe('Empty: description', () => {
  it('R2: a string is the text, never HTML', () => {
    render(Empty, { props: { description: '<b>Nothing</b>' } });
    expect(part('description')!.textContent).toBe('<b>Nothing</b>');
    expect(part('description')!.querySelector('b')).toBeNull();
  });

  it('R2: a snippet is drawn in the description', () => {
    render(Empty, { props: { description: raw('<span>Create <a href="#x">one</a></span>') } });
    expect(part('description')!.querySelector('a')).toHaveTextContent('one');
  });

  it('R2: 0 is drawn (React 59101)', () => {
    render(Empty, { props: { description: 0 } });
    expect(part('description')!.textContent).toBe('0');
  });

  for (const [name, value] of [['false', false], ['null', null], ["''", '']] as const) {
    it(`R2: ${name} draws no element for the description`, () => {
      render(Empty, { props: { description: value } });
      expect(part('description')).toBeNull();
      expect(parts()).toEqual(['ads-empty-image']);
    });
  }

  it('R2: undefined is the default, "No data"', () => {
    render(Empty, { props: { description: undefined } });
    expect(part('description')).toHaveTextContent('No data');
  });
});

describe('Empty: picture', () => {
  it("R3: image=\"default\" is the same as none given", () => {
    render(Empty, { props: { image: 'default' } });
    expect(appClasses(drawing())).toEqual(['ads-empty-image-default']);
    expect(root()).not.toHaveClass('ads-empty-simple');
  });

  it('R3: image="simple" draws the simple picture and marks the root, which keeps its distance', () => {
    render(Empty, { props: { image: 'simple' } });
    expect(appClasses(drawing())).toEqual(['ads-empty-image-simple']);
    expect(appClasses(root())).toEqual(['ads-empty', 'ads-empty-simple']);
  });

  it('R3: the two drawings are the ones of Ant Design: their canvas and their number of shapes', () => {
    const big = render(Empty);
    expect(drawing()!.getAttribute('viewBox')).toBe('0 0 184 152');
    expect(drawing()!.querySelectorAll('path, ellipse, circle')).toHaveLength(7);
    big.unmount();
    render(Empty, { props: { image: 'simple' } });
    expect(drawing()!.getAttribute('viewBox')).toBe('0 0 64 41');
    expect(drawing()!.querySelectorAll('path, ellipse, circle')).toHaveLength(3);
  });

  it('R3: neither drawing carries a title (it would be read, and shown as a tip on hover)', () => {
    for (const image of ['default', 'simple']) {
      const view = render(Empty, { props: { image } });
      expect(drawing()!.querySelector('title'), image).toBeNull();
      view.unmount();
    }
  });

  it('R4: another string is the address of an <img>, and the root is not the simple one', () => {
    render(Empty, { props: { image: '/pictures/box.svg' } });
    expect(img()).toHaveAttribute('src', '/pictures/box.svg');
    expect(drawing()).toBeNull();
    expect(root()).not.toHaveClass('ads-empty-simple');
  });

  it('R4: a file named like a keyword is written with a path', () => {
    render(Empty, { props: { image: './simple' } });
    expect(img()).toHaveAttribute('src', './simple');
  });

  it('R5: a snippet is drawn in the picture box as it is', () => {
    render(Empty, { props: { image: raw('<span class="mine">?</span>') as Snippet } });
    expect(appClasses(picture())).toEqual([]);
    expect(picture()).toHaveClass('mine');
    expect(drawing()).toBeNull();
    expect(img()).toBeNull();
  });

  for (const [name, value] of [['false', false], ['null', null], ["''", '']] as const) {
    it(`R3: image=${name} draws no picture box`, () => {
      render(Empty, { props: { image: value } });
      expect(part('image')).toBeNull();
      expect(parts()).toEqual(['ads-empty-description']);
    });
  }
});

describe('Empty: footer', () => {
  it('R6: children are the footer, after the text', () => {
    render(Empty, { props: { children: raw('<button type="button">Create</button>') } });
    expect(parts()).toEqual(['ads-empty-image', 'ads-empty-description', 'ads-empty-footer']);
    expect(part('footer')!.querySelector('button')).toHaveTextContent('Create');
  });

  it('R6: without children there is no footer element', () => {
    render(Empty);
    expect(part('footer')).toBeNull();
  });
});

describe('Empty: every prop may change', () => {
  it('R7: picture, text, name and footer follow the new props', async () => {
    const view = render(Empty, { props: { description: 'One' } });
    await view.rerender({ description: 'Two', image: 'simple' });
    expect(part('description')).toHaveTextContent('Two');
    expect(appClasses(drawing())).toEqual(['ads-empty-image-simple']);
    expect(root()).toHaveClass('ads-empty-simple');
    await view.rerender({ description: false, image: 'simple' });
    expect(part('description')).toBeNull();
    expect(drawing()).toHaveAttribute('aria-label', 'No data');
    await view.rerender({ description: false, image: 'simple', imageAlt: 'Nada' });
    expect(drawing()).toHaveAttribute('aria-label', 'Nada');
    await view.rerender({ description: 'Back', image: '/a.png', imageAlt: undefined });
    expect(img()).toHaveAttribute('alt', '');
    expect(root()).not.toHaveClass('ads-empty-simple');
    await view.rerender({ image: false, children: raw('<i>x</i>') });
    expect(part('image')).toBeNull();
    expect(part('footer')).not.toBeNull();
  });
});

describe('Empty: classes, styles and attributes', () => {
  it('class, style and native attributes go to the root', () => {
    render(Empty, { props: { class: 'mine', style: 'padding: 4px', id: 'e1', 'data-testid': 'x', title: 'tip' } });
    expect(root()).toHaveClass('ads-empty', 'mine');
    expect(root().getAttribute('style')).toContain('padding: 4px');
    expect(root()).toHaveAttribute('id', 'e1');
    expect(root()).toHaveAttribute('data-testid', 'x');
    expect(root()).toHaveAttribute('title', 'tip');
  });

  it('classNames: a class on each of the four parts', () => {
    render(Empty, {
      props: {
        children: raw('<i>x</i>'),
        classNames: { root: 'r', image: 'i', description: 'd', footer: 'f' }
      }
    });
    expect(root()).toHaveClass('r');
    expect(part('image')).toHaveClass('i');
    expect(part('description')).toHaveClass('d');
    expect(part('footer')).toHaveClass('f');
  });

  it('styles: inline styles on each of the four parts, custom properties included', () => {
    render(Empty, {
      props: {
        children: raw('<i>x</i>'),
        styles: {
          root: { '--ads-empty-image-height': '60px' },
          image: { opacity: 0.5 },
          description: { color: 'red' },
          footer: { 'margin-top': '4px' }
        }
      }
    });
    expect(root().style.getPropertyValue('--ads-empty-image-height')).toBe('60px');
    expect(part('image')!.style.opacity).toBe('0.5');
    expect(part('description')!.style.color).toBe('red');
    expect(part('footer')!.style.marginTop).toBe('4px');
  });

  it('styles.root is written after style, so it wins', () => {
    render(Empty, { props: { style: 'padding-top: 1px', styles: { root: { 'padding-top': '2px' } } } });
    expect(root().style.paddingTop).toBe('2px');
  });

  it('no style attribute when nothing is given', () => {
    render(Empty);
    expect(root()).not.toHaveAttribute('style');
    expect(part('image')).not.toHaveAttribute('style');
    expect(part('description')).not.toHaveAttribute('style');
  });
});

describe('Empty: a11y', () => {
  it('P7: no role, no live region and nothing to focus on the root', () => {
    render(Empty);
    expect(root()).not.toHaveAttribute('role');
    expect(root()).not.toHaveAttribute('aria-live');
    expect(root()).not.toHaveAttribute('tabindex');
  });

  for (const image of ['default', 'simple']) {
    it(`A1: ${image}: with a text the drawing is hidden, so "No data" is read once (React 59128)`, () => {
      render(Empty, { props: { image } });
      expect(drawing()).toHaveAttribute('aria-hidden', 'true');
      expect(drawing()).not.toHaveAttribute('role');
      expect(drawing()).not.toHaveAttribute('aria-label');
    });

    it(`A2: ${image}: with no text the drawing is an image named "No data"`, () => {
      render(Empty, { props: { image, description: false } });
      expect(drawing()).toHaveAttribute('role', 'img');
      expect(drawing()).toHaveAttribute('aria-label', 'No data');
      expect(drawing()).not.toHaveAttribute('aria-hidden');
    });

    it(`A3: ${image}: imageAlt names the drawing, with a text and without`, () => {
      const view = render(Empty, { props: { image, imageAlt: 'Empty inbox' } });
      expect(drawing()).toHaveAttribute('role', 'img');
      expect(drawing()).toHaveAttribute('aria-label', 'Empty inbox');
      view.unmount();
      render(Empty, { props: { image, imageAlt: 'Пусто', description: false } });
      expect(drawing()).toHaveAttribute('aria-label', 'Пусто');
    });

    it(`A3: ${image}: imageAlt="" hides the drawing even with no text`, () => {
      render(Empty, { props: { image, imageAlt: '', description: false } });
      expect(drawing()).toHaveAttribute('aria-hidden', 'true');
      expect(drawing()).not.toHaveAttribute('role');
    });
  }

  it('A1 to A3: the URL picture follows the same rule with its alt', () => {
    const shown = render(Empty, { props: { image: '/a.png' } });
    expect(img()).toHaveAttribute('alt', '');
    shown.unmount();
    const alone = render(Empty, { props: { image: '/a.png', description: false } });
    expect(img()).toHaveAttribute('alt', 'No data');
    alone.unmount();
    render(Empty, { props: { image: '/a.png', imageAlt: 'A closed box' } });
    expect(img()).toHaveAttribute('alt', 'A closed box');
  });

  it('A4: a snippet picture is left as the consumer wrote it, imageAlt included (P6)', () => {
    render(Empty, { props: { image: raw('<span>★</span>'), imageAlt: 'ignored', description: false } });
    expect(picture()!.outerHTML).toBe('<span>★</span>');
    expect(part('image')).not.toHaveAttribute('aria-hidden');
    expect(part('image')).not.toHaveAttribute('role');
    expect(document.body.innerHTML).not.toContain('ignored');
  });

  const forms: Array<[string, Record<string, unknown>]> = [
    ['default', {}],
    ['simple', { image: 'simple' }],
    ['no description', { description: false }],
    ['no picture', { image: false }],
    ['URL picture', { image: '/a.png', description: false }],
    ['with actions', { children: raw('<button type="button">Create</button>') }]
  ];
  for (const [name, props] of forms) {
    it(`A5: axe finds nothing: ${name}`, async () => {
      const view = render(Empty, { props });
      const result = await axe.run(view.container, AXE_OPTIONS);
      expect(result.violations.map((violation) => violation.id)).toEqual([]);
    });
  }

  it('A5: the axe check does see an unnamed image (the rule is on)', async () => {
    const host = document.createElement('div');
    host.innerHTML = '<svg role="img"></svg>';
    document.body.append(host);
    const result = await axe.run(host, AXE_OPTIONS);
    host.remove();
    expect(result.violations.map((violation) => violation.id)).toContain('svg-img-alt');
  });
});

describe('Empty: mounted by hand', () => {
  it('leaves nothing behind when it is removed', () => {
    const target = document.createElement('div');
    const component = mount(Empty, { target });
    flushSync();
    expect(root(target)).not.toBeNull();
    unmount(component);
    flushSync();
    expect(target.querySelector('.ads-empty')).toBeNull();
  });
});
