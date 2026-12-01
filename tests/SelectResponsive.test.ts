// `maxTagCount="responsive"` (specs/select.md, "Responsive tags", T1 to T9; specs/selection-tags.md): one row with as many
// tags as fit. jsdom has no layout, so the widths are given to the elements; the real row is in e2e/select.spec.ts.
import { fireEvent, render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Select from '../src/lib/Select/Select.svelte';
import SelectResponsiveHarness from './fixtures/SelectResponsiveHarness.svelte';
import { AXE_OPTIONS, combobox, fakeTagWidths, named, optionNamed, removeButtons, root } from './selectHelpers';

const PEOPLE = ['Ada', 'Grace', 'Linus', 'Margaret', 'Dennis'];
const base = { ...named, mode: 'multiple' as const, options: PEOPLE, maxTagCount: 'responsive' as const };

let room = 200;
let search = 10;
class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  observed = new Set<Element>();
  disconnected = false;
  constructor(public callback: () => void) {
    FakeResizeObserver.instances.push(this);
  }
  observe(element: Element) {
    this.observed.add(element);
  }
  unobserve(element: Element) {
    this.observed.delete(element);
  }
  disconnect() {
    this.disconnected = true;
  }
}
/** The observers of the row: those that watch a tag (the popup of the list has observers of its own). */
const live = () =>
  FakeResizeObserver.instances.filter(
    (observer) => !observer.disconnected && [...observer.observed].some((element) => element.hasAttribute('data-ads-tag'))
  );
const resize = async () => {
  live()[0].callback();
  await tick();
};

beforeEach(() => {
  room = 200;
  search = 10;
  FakeResizeObserver.instances = [];
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  // Tags of 60 and a tag for the rest of 40.
  fakeTagWidths({ room: () => room, tag: () => 60, rest: () => 40, search: () => search });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.querySelectorAll('.ads-popup').forEach((element) => element.remove());
});

const tags = () => [...root().querySelectorAll<HTMLElement>('[data-ads-tag]')];
const rest = () => root().querySelector<HTMLElement>('[data-ads-rest]');
const text = (element: Element) => element.textContent!.trim();
const shown = () => tags().filter((tag) => !tag.hasAttribute('data-ads-hidden')).map(text);
const hidden = () => tags().filter((tag) => tag.hasAttribute('data-ads-hidden')).map(text);
const restShown = () => (rest() && !rest()!.hasAttribute('data-ads-hidden') ? text(rest()!) : null);

describe('Select, one row of tags (maxTagCount="responsive")', () => {
  it('T1: the field is marked as a row; the tags, the tag for the rest and the search field stand in one container', () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace'] } });
    expect(root()).toHaveClass('ads-select-responsive', 'ads-select-responsive-value');
    const row = tags()[0].parentElement!;
    expect(row).toHaveClass('ads-select-content');
    // Two tags, the tag for the rest, the search field and the hidden text of the value, in this order.
    const marks = ['ads-select-tag-rest', 'ads-select-tag', 'ads-select-search'];
    expect([...row.children].map((child) => marks.find((name) => child.classList.contains(name)))).toEqual([
      'ads-select-tag', 'ads-select-tag', 'ads-select-tag-rest', 'ads-select-search', undefined
    ]);
  });

  it('T2: the leading tags that fit next to the rest and the search field are shown; the others are hidden and counted', () => {
    // 190 beside the search field: the rest and two tags take 160, a third would take 220.
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    expect(shown()).toEqual(['Ada', 'Grace']);
    expect(hidden()).toEqual(['Linus', 'Margaret']);
    expect(restShown()).toBe('+ 2 ...');
    expect(rest()).toHaveClass('ads-select-tag-rest');
    expect(hidden()).toHaveLength(2);
    expect(tags()[2]).toHaveClass('ads-selection-tag-hidden');
    expect(tags()[1]).not.toHaveClass('ads-selection-tag-hidden');
  });

  it('T3: when everything fits no tag is hidden and the tag for the rest is not shown', () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus'] } });
    room = 400;
    // The first render measured 200: measure again with the wider row.
    live()[0].callback();
    return tick().then(() => {
      expect(shown()).toEqual(['Ada', 'Grace', 'Linus']);
      expect(restShown()).toBeNull();
      // It stays in the page to be measured, and stands for the last tag.
      expect(text(rest()!)).toBe('+ 1 ...');
      expect(rest()).toHaveClass('ads-selection-tag-hidden');
    });
  });

  it('T4: when not even one fits, only the tag for the rest is shown', () => {
    room = 100;
    render(Select, { props: { ...base, value: ['Ada', 'Grace'] } });
    expect(shown()).toEqual([]);
    expect(restShown()).toBe('+ 2 ...');
    expect(rest()).toHaveClass('ads-selection-tag-fluid');
  });

  it('T5: the width of the search field is taken from the room of the tags', async () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus'] } });
    expect(shown()).toEqual(['Ada', 'Grace', 'Linus']);
    search = 60;
    await resize();
    expect(shown()).toEqual(['Ada']);
    expect(restShown()).toBe('+ 2 ...');
  });

  it('T6: a change of the width gives the new row', async () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    room = 120;
    await resize();
    expect(shown()).toEqual(['Ada']);
    room = 600;
    await resize();
    expect(shown()).toEqual(['Ada', 'Grace', 'Linus', 'Margaret']);
  });

  it('T6: a change of the selection is measured at once, and the watching starts again with the new tags', async () => {
    const user = userEvent.setup();
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus'] } });
    expect(restShown()).toBeNull();
    await user.click(combobox());
    await user.click(optionNamed('Dennis'));
    expect(shown()).toEqual(['Ada', 'Grace']);
    expect(restShown()).toBe('+ 2 ...');
    expect(live()).toHaveLength(1);
    expect([...live()[0].observed]).toEqual(expect.arrayContaining(tags()));
  });

  it('T6: with the last value removed nothing is watched any more', async () => {
    render(Select, { props: { ...base, value: ['Ada'] } });
    expect(live()).toHaveLength(1);
    await fireEvent.click(removeButtons()[0]);
    expect(tags()).toEqual([]);
    expect(rest()).toBeNull();
    expect(live()).toHaveLength(0);
    expect(root()).not.toHaveClass('ads-select-responsive-value');
  });

  it('T8: maxTagPlaceholder as a snippet gets the hidden options, and follows the row', async () => {
    render(SelectResponsiveHarness, { props: { value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    await tick();
    expect(rest()!.querySelector('b')).toHaveTextContent('Linus+Margaret');
    room = 120;
    await resize();
    expect(rest()!.querySelector('b')).toHaveTextContent('Grace+Linus+Margaret');
  });

  it('T8: maxTagPlaceholder as a text replaces the count', () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'], maxTagPlaceholder: 'more' } });
    expect(restShown()).toBe('more');
  });

  it('T8: custom tags (tagRender) collapse like the others', async () => {
    render(SelectResponsiveHarness, { props: { value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    await tick();
    expect(tags()[0]).toHaveClass('ads-select-tag-slot');
    expect(shown()).toEqual(['Ada', 'Grace']);
    expect(hidden()).toEqual(['Linus', 'Margaret']);
    expect(tags()[3]).toHaveClass('ads-selection-tag-hidden');
  });

  it('T8: a disabled field collapses too; maxTagTextLength cuts the texts', () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'], disabled: true, maxTagTextLength: 3 } });
    expect(shown()).toEqual(['Ada', 'Gra...']);
    expect(removeButtons()).toEqual([]);
  });

  it('T8: Backspace removes the last value also when its tag is hidden', async () => {
    const onchange = vi.fn();
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'], onchange } });
    await fireEvent.keyDown(combobox(), { key: 'Backspace' });
    expect(onchange.mock.calls[0][0]).toEqual(['Ada', 'Grace', 'Linus']);
  });

  it('T9: a single field ignores it', () => {
    render(Select, { props: { ...named, options: PEOPLE, value: 'Ada', maxTagCount: 'responsive' } });
    expect(root()).not.toHaveClass('ads-select-responsive');
    expect(rest()).toBeNull();
    expect(live()).toHaveLength(0);
  });

  it('T9: a field that searches still describes itself with every selected value', () => {
    render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    expect(combobox()).toHaveAccessibleDescription('Ada, Grace, Linus, Margaret');
  });

  it('T9: a field that does not search measures its own row', () => {
    search = 0;
    render(Select, { props: { ...base, showSearch: false, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    expect(tags()[0].parentElement).toHaveClass('ads-select-selector');
    expect(shown()).toEqual(['Ada', 'Grace']);
    expect(restShown()).toBe('+ 2 ...');
  });

  it('a number in maxTagCount draws only that many tags and watches nothing', () => {
    render(Select, { props: { ...base, maxTagCount: 1, value: ['Ada', 'Grace', 'Linus'] } });
    expect(tags().map(text)).toEqual(['Ada']);
    expect(rest()).not.toHaveClass('ads-selection-tag-fluid');
    expect(live()).toHaveLength(0);
    expect(root()).not.toHaveClass('ads-select-responsive');
  });

  it('a change from a number to responsive and back starts and stops the watching', async () => {
    const view = render(Select, { props: { ...base, maxTagCount: 1, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    await view.rerender({ maxTagCount: 'responsive' });
    expect(shown()).toEqual(['Ada', 'Grace']);
    expect(live()).toHaveLength(1);
    await view.rerender({ maxTagCount: 3 });
    expect(live()).toHaveLength(0);
    expect(tags().map(text)).toEqual(['Ada', 'Grace', 'Linus']);
    expect(hidden()).toEqual([]);
  });

  it('axe: a row with hidden tags has no violations', async () => {
    const { container } = render(Select, { props: { ...base, value: ['Ada', 'Grace', 'Linus', 'Margaret'] } });
    const result = await axe.run(container, AXE_OPTIONS);
    expect(result.violations).toEqual([]);
  });
});
