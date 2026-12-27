import { render } from '@testing-library/svelte';
import axe from 'axe-core';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Divider from '../src/lib/Divider/Divider.svelte';
import { Divider as Exported } from '../src/lib/index';
import DividerHarness from './fixtures/DividerHarness.svelte';

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const text = (words: string) => raw(`<span>${words}</span>`);
const root = (host: ParentNode = document) => host.querySelector('.ads-divider') as HTMLElement;
/** The component's own classes; Svelte adds a generated scoping class that tests ignore. */
const appClasses = (element: Element | null) => [...(element?.classList ?? [])].filter((name) => name.startsWith('ads-'));
const parts = () => [...root().children].map((child) => appClasses(child).join(' '));

const AXE_OPTIONS = {
  runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
  rules: { 'color-contrast': { enabled: false }, region: { enabled: false } }
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('Divider: D1 horizontal without a title', () => {
  it('D1: a div separator with the horizontal and solid classes and no children', () => {
    render(Divider);
    expect(root().tagName).toBe('DIV');
    expect(root()).toHaveAttribute('role', 'separator');
    expect(root()).not.toHaveAttribute('aria-orientation');
    expect(appClasses(root())).toEqual(['ads-divider', 'ads-divider-horizontal', 'ads-divider-solid']);
    expect(root().children).toHaveLength(0);
  });

  it('D1: it is exported from the library', () => {
    expect(Exported).toBe(Divider);
  });

  it('D1: native attributes reach the root', () => {
    render(Divider, { props: { id: 'line', 'data-x': '1', 'aria-label': 'Between sections' } as never });
    expect(root()).toHaveAttribute('id', 'line');
    expect(root()).toHaveAttribute('data-x', '1');
    expect(root()).toHaveAttribute('aria-label', 'Between sections');
  });
});

describe('Divider: D1 role given by the owner', () => {
  it('D1: a role of the owner wins, so a decorative line can say role="none"', () => {
    render(Divider, { props: { role: 'none' } as never });
    expect(root()).toHaveAttribute('role', 'none');
    document.body.innerHTML = '';
    render(Divider, { props: { vertical: true, role: 'none' } as never });
    expect(root()).toHaveAttribute('role', 'none');
  });
});

describe('Divider: D2 size', () => {
  for (const [size, name] of [
    ['small', 'ads-divider-sm'],
    ['medium', 'ads-divider-md'],
    ['middle', 'ads-divider-md'],
    ['large', 'ads-divider-lg']
  ] as const) {
    it(`D2: ${size} adds ${name}`, () => {
      render(Divider, { props: { size } });
      expect(root()).toHaveClass(name);
    });
  }

  it('D2: unset adds no size class, with and without a title', () => {
    render(Divider);
    render(Divider, { props: { children: text('Title') } });
    for (const line of document.querySelectorAll('.ads-divider')) {
      expect(appClasses(line).filter((name) => /-(sm|md|lg)$/.test(name))).toEqual([]);
    }
  });

  it('D2: a titled line takes the size too', () => {
    render(Divider, { props: { size: 'small', children: text('Title') } });
    expect(root()).toHaveClass('ads-divider-sm', 'ads-divider-with-text');
  });

  it('D2: a vertical line ignores the size', () => {
    render(Divider, { props: { vertical: true, size: 'small' } });
    expect(appClasses(root())).toEqual(['ads-divider', 'ads-divider-vertical', 'ads-divider-solid']);
  });

  it('D2: a wrong size throws outside production', () => {
    expect(() => render(Divider, { props: { size: 'huge' as never } })).toThrow(/size must be one of/);
  });

  it('D2: a wrong size is unset in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Divider, { props: { size: 'huge' as never } });
    expect(appClasses(root())).toEqual(['ads-divider', 'ads-divider-horizontal', 'ads-divider-solid']);
  });
});

describe('Divider: D3 title', () => {
  it('D3: the line, the title, the line; the pieces of the line are hidden and the root has no role', () => {
    render(Divider, { props: { children: text('Payment') } });
    expect(root()).not.toHaveAttribute('role');
    expect(root()).toHaveClass('ads-divider-with-text', 'ads-divider-with-text-center');
    expect(parts()).toEqual(['ads-divider-rail ads-divider-rail-start', 'ads-divider-content', 'ads-divider-rail ads-divider-rail-end']);
    for (const rail of root().querySelectorAll('.ads-divider-rail')) expect(rail).toHaveAttribute('aria-hidden', 'true');
    expect(root().querySelector('.ads-divider-content')).toHaveTextContent('Payment');
  });

  it('D3: plain adds ads-divider-plain to a titled line only', () => {
    render(Divider, { props: { plain: true, children: text('or') } });
    expect(root()).toHaveClass('ads-divider-plain');
    document.body.innerHTML = '';
    render(Divider, { props: { plain: true } });
    expect(root()).not.toHaveClass('ads-divider-plain');
  });

  it('D3: a link and a heading in the title keep their roles (no separator around them)', () => {
    render(DividerHarness, { props: { scene: 'heading' } });
    expect(document.querySelector('[role="separator"]')).toBeNull();
    expect(document.querySelector('.ads-divider-content h3')).toHaveTextContent('Delivery terms');
    expect(document.querySelector('.ads-divider-content a')).toHaveAttribute('href', '#terms');
  });
});

describe('Divider: D4 titlePlacement', () => {
  for (const placement of ['start', 'center', 'end'] as const) {
    it(`D4: ${placement} adds ads-divider-with-text-${placement}`, () => {
      render(Divider, { props: { titlePlacement: placement, children: text('Title') } });
      expect(root()).toHaveClass(`ads-divider-with-text-${placement}`);
    });
  }

  it('D4: without a title the placement draws nothing', () => {
    render(Divider, { props: { titlePlacement: 'start' } });
    expect(appClasses(root())).toEqual(['ads-divider', 'ads-divider-horizontal', 'ads-divider-solid']);
  });

  it('D4: a wrong placement throws outside production', () => {
    expect(() => render(Divider, { props: { titlePlacement: 'left' as never, children: text('x') } })).toThrow(
      /titlePlacement must be one of start, center, end/
    );
  });

  it('D4: a wrong placement is center in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Divider, { props: { titlePlacement: 'left' as never, children: text('x') } });
    expect(root()).toHaveClass('ads-divider-with-text-center');
  });
});

describe('Divider: D5 variant and dashed', () => {
  for (const variant of ['solid', 'dashed', 'dotted'] as const) {
    it(`D5: variant ${variant} adds ads-divider-${variant}`, () => {
      render(Divider, { props: { variant } });
      expect(root()).toHaveClass(`ads-divider-${variant}`);
    });
  }

  it('D5: dashed is variant dashed', () => {
    render(Divider, { props: { dashed: true } });
    expect(root()).toHaveClass('ads-divider-dashed');
    expect(root()).not.toHaveClass('ads-divider-solid');
  });

  it('D5: an explicit variant wins over dashed', () => {
    render(Divider, { props: { dashed: true, variant: 'dotted' } });
    expect(root()).toHaveClass('ads-divider-dotted');
    expect(root()).not.toHaveClass('ads-divider-dashed');
  });

  it('D5: a wrong variant throws outside production', () => {
    expect(() => render(Divider, { props: { variant: 'double' as never } })).toThrow(/variant must be one of/);
  });

  it('D5: a wrong variant is solid in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Divider, { props: { variant: 'double' as never } });
    expect(root()).toHaveClass('ads-divider-solid');
  });
});

describe('Divider: D6 vertical', () => {
  it('D6: vertical is a span separator that says it is vertical', () => {
    render(Divider, { props: { vertical: true } });
    expect(root().tagName).toBe('SPAN');
    expect(root()).toHaveAttribute('role', 'separator');
    expect(root()).toHaveAttribute('aria-orientation', 'vertical');
    expect(root()).toHaveClass('ads-divider-vertical');
  });

  it('D6: orientation="vertical" is the same', () => {
    render(Divider, { props: { orientation: 'vertical' } });
    expect(root().tagName).toBe('SPAN');
    expect(root()).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('D6: a title in a vertical line throws outside production', () => {
    expect(() => render(Divider, { props: { vertical: true, children: text('x') } })).toThrow(/vertical divider takes no title/);
  });

  it('D6: a title in a vertical line is left out in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Divider, { props: { vertical: true, children: text('x') } });
    expect(root().tagName).toBe('SPAN');
    expect(root().textContent).toBe('');
    expect(root()).not.toHaveClass('ads-divider-with-text');
  });

  it('D6: the server render keeps a vertical line inside its paragraph', () => {
    const output = execFileSync(
      process.execPath,
      [
        join(import.meta.dirname, 'helpers/renderOnServer.mjs'),
        JSON.stringify([{ file: 'tests/fixtures/DividerHarness.svelte', props: { scene: 'paragraph' } }])
      ],
      { cwd: join(import.meta.dirname, '..'), encoding: 'utf8' }
    );
    const [html] = JSON.parse(output) as string[];
    const host = document.createElement('div');
    host.innerHTML = html!;
    // A div here would end the paragraph in the parser of the browser and leave the second link outside.
    const paragraph = host.querySelector('p')!;
    expect(paragraph.querySelector('.ads-divider-vertical')).not.toBeNull();
    expect(paragraph.querySelectorAll('a')).toHaveLength(2);
  }, 30_000);
});

describe('Divider: D7 orientation', () => {
  it('D7: orientation wins over vertical', () => {
    render(Divider, { props: { orientation: 'horizontal', vertical: true } });
    expect(root().tagName).toBe('DIV');
    expect(root()).toHaveClass('ads-divider-horizontal');
  });

  it('D7: a wrong orientation throws outside production', () => {
    expect(() => render(Divider, { props: { orientation: 'diagonal' as never } })).toThrow(/orientation must be one of/);
  });

  it('D7: a wrong orientation is horizontal in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(Divider, { props: { orientation: 'diagonal' as never, vertical: true } });
    expect(root()).toHaveClass('ads-divider-horizontal');
  });
});

describe('Divider: D8 empty title', () => {
  it('D8: no children is a line without a title', () => {
    render(Divider, { props: { children: undefined } });
    expect(root()).toHaveAttribute('role', 'separator');
    expect(root().children).toHaveLength(0);
  });

  it('D8: a snippet that draws nothing leaves the title part empty, so CSS hides it', () => {
    const empty = createRawSnippet(() => ({ render: () => '<!---->' }));
    render(Divider, { props: { children: empty } });
    const content = root().querySelector<HTMLElement>('.ads-divider-content')!;
    expect(content.textContent).toBe('');
    expect(content.matches(':empty')).toBe(true);
  });

  it('D8: a title of 0 is drawn', () => {
    render(Divider, { props: { children: raw('<span>0</span>') } });
    expect(root().querySelector('.ads-divider-content')).toHaveTextContent('0');
  });
});

describe('Divider: D9 classNames and styles', () => {
  it('D9: the three parts of a titled line', () => {
    render(Divider, {
      props: {
        children: text('Title'),
        class: 'mine',
        style: 'color: red',
        classNames: { root: 'r', rail: 'l', content: 'c' },
        styles: { root: { color: 'blue' }, rail: { 'border-color': 'green' }, content: { padding: 0 } }
      }
    });
    expect(root()).toHaveClass('mine', 'r');
    expect(root()).not.toHaveClass('l');
    expect(root().style.color).toBe('blue');
    for (const rail of root().querySelectorAll<HTMLElement>('.ads-divider-rail')) {
      expect(rail).toHaveClass('l');
      expect(rail.style.borderColor).toBe('green');
    }
    const content = root().querySelector<HTMLElement>('.ads-divider-content')!;
    expect(content).toHaveClass('c');
    expect(content.style.padding).toBe('0px');
  });

  it('D9: a line without a title is its own rail', () => {
    // The rail comes first, so `style` and `styles.root` win over it.
    render(Divider, {
      props: {
        style: 'color: red',
        classNames: { rail: 'l', root: 'r' },
        styles: { rail: { 'border-color': 'green', color: 'green' }, root: { 'background-color': 'blue' } }
      }
    });
    expect(root()).toHaveClass('l', 'r');
    expect(root().style.borderColor).toBe('green');
    expect(root().style.color).toBe('red');
    expect(root().style.backgroundColor).toBe('blue');
  });

  it('D9: a vertical line is its own rail too', () => {
    render(Divider, { props: { vertical: true, classNames: { rail: 'l' }, styles: { rail: { height: '2em' } } } });
    expect(root()).toHaveClass('l');
    expect(root().style.height).toBe('2em');
  });
});

describe('Divider: D10 updates', () => {
  it('D10: changing the props redraws the divider in place', async () => {
    const view = render(Divider);
    expect(root()).toHaveAttribute('role', 'separator');

    await view.rerender({ children: text('Title'), titlePlacement: 'end' });
    expect(root()).toHaveClass('ads-divider-with-text-end');
    expect(root()).not.toHaveAttribute('role');

    await view.rerender({ children: text('Title'), variant: 'dotted', size: 'small' });
    expect(root()).toHaveClass('ads-divider-dotted', 'ads-divider-sm');

    await view.rerender({ children: undefined, vertical: true });
    expect(root().tagName).toBe('SPAN');
    expect(root()).toHaveAttribute('aria-orientation', 'vertical');
  });
});

describe('Divider: accessibility', () => {
  const scenes: Array<[string, Record<string, unknown>]> = [
    ['line', {}],
    ['title', { children: text('Title') }],
    ['plain title at the start', { children: text('or'), plain: true, titlePlacement: 'start' }],
    ['dashed small', { dashed: true, size: 'small' }]
  ];
  for (const [name, props] of scenes) {
    it(`A1: axe finds nothing: ${name}`, async () => {
      const view = render(Divider, { props });
      const result = await axe.run(view.container, AXE_OPTIONS);
      expect(result.violations).toEqual([]);
    });
  }

  for (const scene of ['paragraph', 'heading'] as const) {
    it(`A1: axe finds nothing: ${scene}`, async () => {
      const view = render(DividerHarness, { props: { scene } });
      const result = await axe.run(view.container, AXE_OPTIONS);
      expect(result.violations).toEqual([]);
    });
  }
});
