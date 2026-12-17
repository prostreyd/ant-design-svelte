import { render } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet, type Component } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as library from '../src/lib/index';
import { lineWidths, resolveAvatarSize, resolveRows, resolveSize, widthOf } from '../src/lib/Skeleton/shape';

const { Skeleton, SkeletonAvatar, SkeletonButton, SkeletonImage, SkeletonInput, SkeletonNode } = library;

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const content = raw('<p data-testid="content">Loaded</p>');
const find = (selector: string) => document.querySelector(selector) as HTMLElement | null;
const root = () => find('.ads-skeleton');
const title = () => find('.ads-skeleton-title');
const avatar = () => find('.ads-skeleton-avatar');
const shape = () => find('.ads-skeleton-shape')!;
const widths = () => [...document.querySelectorAll<HTMLElement>('.ads-skeleton-line')].map((line) => line.style.width);
const draw = (component: unknown, props: Record<string, unknown> = {}) =>
  render(component as Component<Record<string, unknown>>, { props });
const skeleton = (props: Record<string, unknown> = {}) => draw(Skeleton, props);

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('Skeleton: B1 loading', () => {
  it('not given: the skeleton, and the content is not mounted', () => {
    skeleton({ children: content });
    expect(root()).not.toBeNull();
    expect(find('[data-testid="content"]')).toBeNull();
  });

  it('false: the content without a wrapper; back to true: the skeleton again', async () => {
    const view = skeleton({ loading: false, children: content, class: 'own' });
    expect(root()).toBeNull();
    expect(find('[data-testid="content"]')!.parentElement).toBe(view.container);
    await view.rerender({ loading: true, children: content });
    expect(root()).not.toBeNull();
    expect(find('[data-testid="content"]')).toBeNull();
  });

  it('false with no content: nothing', () => {
    expect(skeleton({ loading: false }).container.children).toHaveLength(0);
  });
});

describe('Skeleton: B3 the default title and lines', () => {
  it.each([
    ['no props', {}, '38%', ['', '', '61%']],
    ['an avatar', { avatar: true }, '50%', ['', '']],
    ['an avatar and 1 line', { avatar: true, paragraph: { rows: 1 } }, '50%', ['']],
    ['an avatar and 3 lines', { avatar: true, paragraph: { rows: 3 } }, '50%', ['', '', '61%']],
    ['no title', { title: false }, null, ['', '61%']],
    ['an avatar and no title', { title: false, avatar: true }, null, ['', '61%']],
    ['no paragraph', { paragraph: false }, '100%', []],
    ['an avatar and no paragraph', { paragraph: false, avatar: true }, '100%', []],
    ['1 line', { paragraph: { rows: 1 } }, '38%', ['61%']],
    ['no lines', { paragraph: { rows: 0 } }, '38%', []],
    ['empty objects', { title: {}, paragraph: {} }, '38%', ['', '', '61%']]
  ])('%s', (_, props, titleWidth, lines) => {
    skeleton(props);
    expect(title()?.style.width ?? null).toBe(titleWidth);
    expect(widths()).toEqual(lines);
  });

  it('one width is of the last line', () => {
    skeleton({ paragraph: { rows: 3, width: 200 } });
    expect(widths()).toEqual(['', '', '200px']);
  });

  it('an array goes line by line; lines after its end keep the default, widths after the lines are not used', async () => {
    const view = skeleton({ paragraph: { rows: 3, width: [100, '50%'] } });
    expect(widths()).toEqual(['100px', '50%', '61%']);
    await view.rerender({ paragraph: { rows: 2, width: [50, 60, 70] } });
    expect(widths()).toEqual(['50px', '60px']);
    await view.rerender({ paragraph: { width: [1, 2, 3, 4] } });
    expect(widths()).toEqual(['1px', '2px', '3px']);
  });

  it('B5: a number is pixels, a string is used as it is, an empty string is no width, 0 is a width', () => {
    expect([widthOf(120), widthOf('80%'), widthOf('10ch'), widthOf(''), widthOf(undefined), widthOf(0)]).toEqual(['120px', '80%', '10ch', undefined, undefined, '0px']);
    expect(lineWidths(2, '', '61%')).toEqual([undefined, '61%']);
    skeleton({ title: { width: 120 } });
    expect(title()!.style.width).toBe('120px');
  });
});

describe('Skeleton: B4 the avatar', () => {
  it('a large circle; a square beside a title alone', async () => {
    const view = skeleton({ avatar: true });
    expect(avatar()).toHaveClass('ads-skeleton-circle', 'ads-skeleton-large');
    await view.rerender({ avatar: true, paragraph: false });
    expect(avatar()).toHaveClass('ads-skeleton-square');
    await view.rerender({ avatar: true, title: false, paragraph: false });
    expect(avatar()).toHaveClass('ads-skeleton-circle');
    expect(find('.ads-skeleton-section')).toBeNull();
  });

  it('size and shape of the object', () => {
    skeleton({ avatar: { size: 64, shape: 'square' } });
    expect(avatar()).toHaveClass('ads-skeleton-square');
    expect(avatar()!.style.getPropertyValue('--_height')).toBe('64px');
  });

  it('no avatar, no header', () => {
    skeleton();
    expect(find('.ads-skeleton-header')).toBeNull();
  });
});

describe('Skeleton: round, active, B6 and the parts', () => {
  it('round is of the title and the lines, not of the avatar', () => {
    skeleton({ round: true, avatar: true });
    expect(document.querySelectorAll('.ads-skeleton-round')).toHaveLength(3);
    expect(avatar()).not.toHaveClass('ads-skeleton-round');
  });

  it('active is of every shape, and off by default', async () => {
    const view = skeleton({ avatar: true });
    expect(document.querySelectorAll('.ads-skeleton-active')).toHaveLength(0);
    await view.rerender({ avatar: true, active: true });
    expect(document.querySelectorAll('.ads-skeleton-active')).toHaveLength(4);
  });

  it('B6: everything off is an empty root', () => {
    skeleton({ title: false, paragraph: false });
    expect(root()!.children).toHaveLength(0);
  });

  it('every part gets its class and style, and a style of the title wins over its width', () => {
    const names = ['root', 'header', 'section', 'avatar', 'title', 'paragraph'];
    skeleton({
      avatar: true,
      classNames: Object.fromEntries(names.map((name) => [name, `my-${name}`])),
      styles: { ...Object.fromEntries(names.map((name) => [name, { '--mine': name }])), title: { '--mine': 'title', width: '10px' } }
    });
    for (const name of names) {
      const part = find(name === 'root' ? '.ads-skeleton' : `.ads-skeleton-${name}`)!;
      expect(part, name).toHaveClass(`my-${name}`);
      expect(part.style.getPropertyValue('--mine'), name).toBe(name);
    }
    expect(title()!.style.width).toBe('10px');
  });
});

describe('the separate shapes', () => {
  const sized = [['SkeletonButton', SkeletonButton], ['SkeletonInput', SkeletonInput], ['SkeletonAvatar', SkeletonAvatar]] as const;

  it.each(sized)('%s: size, its aliases and the default', async (_, component) => {
    const view = draw(component);
    expect(shape()).not.toHaveClass('ads-skeleton-large');
    for (const size of ['medium', 'middle', 'default']) {
      await view.rerender({ size });
      expect(shape(), size).toHaveClass('ads-skeleton-medium');
    }
    for (const size of ['large', 'small']) {
      await view.rerender({ size });
      expect(shape()).toHaveClass(`ads-skeleton-${size}`);
    }
  });

  it('SkeletonButton: shape and block', async () => {
    const view = draw(SkeletonButton);
    for (const name of ['default', 'circle', 'round', 'square']) {
      await view.rerender({ shape: name });
      expect(shape()).toHaveClass(`ads-skeleton-${name}`);
    }
    expect(shape()).not.toHaveClass('ads-skeleton-block');
    await view.rerender({ block: true });
    expect(shape()).toHaveClass('ads-skeleton-block');
    await view.rerender({ block: false });
    expect(shape()).not.toHaveClass('ads-skeleton-block');
  });

  it('SkeletonInput: block', () => {
    draw(SkeletonInput, { block: true });
    expect(shape()).toHaveClass('ads-skeleton-input', 'ads-skeleton-block');
  });

  it('SkeletonAvatar: a circle, a square, a number', async () => {
    const view = draw(SkeletonAvatar);
    expect(shape()).toHaveClass('ads-skeleton-circle');
    await view.rerender({ shape: 'square', size: 0 });
    expect(shape()).toHaveClass('ads-skeleton-square');
    expect(shape().style.getPropertyValue('--_height')).toBe('0px');
  });

  it('SkeletonImage draws a picture, SkeletonNode its children or nothing', () => {
    const image = draw(SkeletonImage);
    expect(shape().querySelector('svg')).not.toBeNull();
    image.unmount();
    const empty = draw(SkeletonNode);
    expect(shape().children).toHaveLength(0);
    empty.unmount();
    draw(SkeletonNode, { children: content });
    expect(shape()).toContainElement(find('[data-testid="content"]'));
  });

  it.each([
    ['SkeletonButton', SkeletonButton],
    ['SkeletonAvatar', SkeletonAvatar],
    ['SkeletonInput', SkeletonInput],
    ['SkeletonImage', SkeletonImage],
    ['SkeletonNode', SkeletonNode]
  ])('%s: active', async (_, component) => {
    const view = draw(component);
    expect(shape()).not.toHaveClass('ads-skeleton-active');
    await view.rerender({ active: true });
    expect(shape()).toHaveClass('ads-skeleton-active');
  });
});

describe('B11: wrong values', () => {
  const wrong: [string, unknown, Record<string, unknown>][] = [
    ['size of a button', SkeletonButton, { size: 'huge' }],
    ['shape of a button', SkeletonButton, { shape: 'star' }],
    ['size of an input', SkeletonInput, { size: 3 }],
    ['size of an avatar', SkeletonAvatar, { size: 'huge' }],
    ['a negative size of an avatar', SkeletonAvatar, { size: -1 }],
    ['NaN as a size of an avatar', SkeletonAvatar, { size: NaN }],
    ['shape of an avatar', SkeletonAvatar, { shape: 'round' }],
    ['size of the avatar of a Skeleton', Skeleton, { avatar: { size: 'huge' } }],
    ['shape of the avatar of a Skeleton', Skeleton, { avatar: { shape: 'round' } }],
    ['negative rows', Skeleton, { paragraph: { rows: -1 } }],
    ['a part of a row', Skeleton, { paragraph: { rows: 1.5 } }]
  ];

  it.each(wrong)('%s throws outside production', (_, component, props) => {
    expect(() => draw(component, props)).toThrow(RangeError);
  });

  it('in production the default is used', () => {
    vi.stubEnv('NODE_ENV', 'production');
    for (const [, component, props] of wrong) expect(() => draw(component, props).unmount()).not.toThrow();
    expect(resolveSize('X', 'huge' as never)).toBe('medium');
    expect(resolveAvatarSize('X', -1, 'large')).toBe('large');
    expect(resolveAvatarSize('X', 'huge' as never, 'medium')).toBe('medium');
    expect(resolveRows(-1, 3)).toBe(3);
  });
});

describe('A11y', () => {
  const options = { runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }, rules: { region: { enabled: false }, 'page-has-heading-one': { enabled: false }, 'landmark-one-main': { enabled: false } } };

  it('no heading, no list, no role; every shape is hidden', () => {
    skeleton({ avatar: true });
    expect(document.querySelector('h1, h2, h3, ul, li, [role], [aria-live], [tabindex]')).toBeNull();
    for (const one of document.querySelectorAll('.ads-skeleton-shape')) expect(one).toHaveAttribute('aria-hidden', 'true');
  });

  it('the root is not hidden: the page may name it', async () => {
    const view = skeleton({ role: 'status', 'aria-label': 'Loading the article' });
    expect(view.getByRole('status', { name: 'Loading the article' })).toBe(root());
    expect((await axe.run(view.container, options)).violations).toEqual([]);
  });

  it('axe finds nothing in any component', async () => {
    for (const component of [Skeleton, SkeletonButton, SkeletonAvatar, SkeletonInput, SkeletonImage, SkeletonNode]) {
      const view = draw(component, { active: true });
      expect((await axe.run(view.container, options)).violations).toEqual([]);
      view.unmount();
    }
  });
});
