// The logic that Input and InputTextArea share (src/lib/Input/field.ts): options, counting, caret placement, a press on the box.
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clipText,
  countOf,
  countText,
  focusField,
  focusFromBox,
  isOverLimit,
  normalizeSize,
  resolveCount,
  resolveStatus
} from '../src/lib/Input/field.js';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('field: size', () => {
  it.each([
    ['large', 'large'],
    ['small', 'small'],
    ['medium', 'medium'],
    ['middle', 'medium'],
    ['default', 'medium']
  ] as const)('normalizeSize(%s) is %s', (given, expected) => {
    expect(normalizeSize(given)).toBe(expected);
  });
});

describe('field: status', () => {
  it('resolveStatus: error and warning pass, nothing is nothing', () => {
    expect(resolveStatus('Input', 'error')).toBe('error');
    expect(resolveStatus('Input', 'warning')).toBe('warning');
    expect(resolveStatus('Input', undefined)).toBeUndefined();
    expect(resolveStatus('Input', null)).toBeUndefined();
  });

  it('resolveStatus: an invalid value throws outside production, with the component name', () => {
    expect(() => resolveStatus('InputTextArea', 'info')).toThrow(RangeError);
    expect(() => resolveStatus('InputTextArea', 'info')).toThrow(/InputTextArea status/);
  });

  it('resolveStatus: an invalid value means no status in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    expect(resolveStatus('Input', 'info')).toBeUndefined();
  });
});

describe('field: count', () => {
  it('resolveCount: off by default; no limit', () => {
    const counting = resolveCount(false, undefined, undefined);
    expect(counting.show).toBe(false);
    expect(counting.max).toBeUndefined();
    expect(counting.softMax).toBeUndefined();
  });

  it('resolveCount: showCount turns it on; the native maxlength is the shown limit and not a soft one', () => {
    const counting = resolveCount(true, undefined, 10);
    expect(counting.show).toBe(true);
    expect(counting.max).toBe(10);
    expect(counting.softMax).toBeUndefined();
  });

  it('resolveCount: maxlength may be a numeric string; an empty one is none', () => {
    expect(resolveCount(true, undefined, '8').max).toBe(8);
    expect(resolveCount(true, undefined, '').max).toBeUndefined();
    expect(resolveCount(true, undefined, null).max).toBeUndefined();
  });

  it('resolveCount: count.max wins over maxlength and is the soft limit', () => {
    const counting = resolveCount(true, { max: 5 }, 10);
    expect(counting.max).toBe(5);
    expect(counting.softMax).toBe(5);
  });

  it('resolveCount: count.show wins over showCount, a function formats', () => {
    expect(resolveCount(true, { show: false }, undefined).show).toBe(false);
    expect(resolveCount(false, { show: true }, undefined).show).toBe(true);
    const formatter = () => 'x';
    expect(resolveCount(false, { show: formatter }, undefined)).toMatchObject({ show: true, formatter });
    expect(resolveCount({ formatter }, undefined, undefined)).toMatchObject({ show: true, formatter });
  });

  it('countOf: code points, so an emoji outside the BMP counts 1 and not 2', () => {
    const counting = resolveCount(true, undefined, undefined);
    expect('😀'.length).toBe(2);
    expect(countOf(counting, '😀a')).toBe(2);
    expect(countOf(counting, '')).toBe(0);
  });

  it('countOf: a combined emoji sequence counts as its code points (5 for a family), not as one', () => {
    const counting = resolveCount(true, undefined, undefined);
    expect(countOf(counting, '\u{1F468}\u200D\u{1F469}\u200D\u{1F467}')).toBe(5);
    expect(countOf(counting, 'e\u0301')).toBe(2);
  });

  it('countOf: the strategy replaces the default count', () => {
    const counting = resolveCount(true, { strategy: (value) => value.split(' ').length }, undefined);
    expect(countOf(counting, 'one two three')).toBe(3);
  });

  it('isOverLimit: only a soft limit can be passed, and only strictly', () => {
    const soft = resolveCount(true, { max: 3 }, undefined);
    expect(isOverLimit(soft, 'abc')).toBe(false);
    expect(isOverLimit(soft, 'abcd')).toBe(true);
    expect(isOverLimit(resolveCount(true, undefined, 3), 'abcdef')).toBe(false);
  });

  it('countText: n, or n / max, or what the formatter returns with the info', () => {
    expect(countText(resolveCount(true, undefined, undefined), 'abc')).toBe('3');
    expect(countText(resolveCount(true, undefined, 10), 'abc')).toBe('3 / 10');
    const formatter = vi.fn(({ count, maxLength, value }) => `${value}:${count}:${maxLength}`);
    expect(countText(resolveCount({ formatter }, { max: 7 }, undefined), 'ab')).toBe('ab:2:7');
    expect(formatter).toHaveBeenCalledWith({ value: 'ab', count: 2, maxLength: 7 });
  });

  it('clipText: cuts only with an exceedFormatter and only past the soft limit', () => {
    const exceedFormatter = vi.fn((value: string, { max }: { max: number }) => [...value].slice(0, max).join(''));
    const counting = resolveCount(true, { max: 3, exceedFormatter }, undefined);
    expect(clipText(counting, 'abc')).toBe('abc');
    expect(exceedFormatter).not.toHaveBeenCalled();
    expect(clipText(counting, 'abcdef')).toBe('abc');
    expect(exceedFormatter).toHaveBeenCalledWith('abcdef', { max: 3 });
    expect(clipText(resolveCount(true, { max: 3 }, undefined), 'abcdef')).toBe('abcdef');
    expect(clipText(resolveCount(true, { exceedFormatter }, undefined), 'abcdef')).toBe('abcdef');
  });
});

describe('field: focus', () => {
  function fake(value: string) {
    return {
      value,
      focus: vi.fn(),
      select: vi.fn(),
      setSelectionRange: vi.fn()
    } as unknown as HTMLInputElement;
  }

  it('focusField: does nothing without an element', () => {
    expect(() => focusField(undefined, { cursor: 'end' })).not.toThrow();
  });

  it('focusField: focuses, passing preventScroll', () => {
    const element = fake('abc');
    focusField(element, { preventScroll: true });
    expect(element.focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(element.setSelectionRange).not.toHaveBeenCalled();
    expect(element.select).not.toHaveBeenCalled();
  });

  it('focusField: the cursor option places the caret or selects the text', () => {
    const start = fake('abc');
    focusField(start, { cursor: 'start' });
    expect(start.setSelectionRange).toHaveBeenCalledWith(0, 0);
    const end = fake('abc');
    focusField(end, { cursor: 'end' });
    expect(end.setSelectionRange).toHaveBeenCalledWith(3, 3);
    const all = fake('abc');
    focusField(all, { cursor: 'all' });
    expect(all.select).toHaveBeenCalledTimes(1);
  });

  it('focusField: an input type without a selection (it throws) is not an error', () => {
    const element = fake('abc');
    (element.setSelectionRange as ReturnType<typeof vi.fn>).mockImplementation(() => {
      throw new DOMException('no selection', 'InvalidStateError');
    });
    expect(() => focusField(element, { cursor: 'end' })).not.toThrow();
    expect(element.focus).toHaveBeenCalled();
  });
});

describe('field: a press on the box', () => {
  /** A box with an input, a prefix with an icon, and a suffix with the given inner markup; listens like the field. */
  function mountBox(suffix = '<span class="icon">*</span>', disabled = false) {
    const host = document.createElement('div');
    host.innerHTML = `<span class="box"><span class="prefix"><svg></svg></span><input value="abcdef" /><span class="suffix">${suffix}</span></span>`;
    document.body.append(host);
    const box = host.querySelector('.box') as HTMLElement;
    const input = host.querySelector('input') as HTMLInputElement;
    box.addEventListener('mousedown', (event) => focusFromBox(event, input, disabled));
    return { host, box, input };
  }
  const press = (target: Element, init: MouseEventInit = {}) => {
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0, ...init });
    target.dispatchEvent(event);
    return event;
  };

  afterEach(() => {
    document.body.replaceChildren();
  });

  it('a press on the box, the prefix or the suffix focuses the input and prevents the default', () => {
    const { host, box, input } = mountBox();
    for (const target of [box, host.querySelector('.prefix svg')!, host.querySelector('.suffix .icon')!]) {
      input.blur();
      const event = press(target);
      expect(document.activeElement).toBe(input);
      expect(event.defaultPrevented).toBe(true);
    }
  });

  it('a focused input keeps its caret', () => {
    const { box, input } = mountBox();
    input.focus();
    input.setSelectionRange(2, 2);
    const focus = vi.spyOn(input, 'focus');
    press(box);
    expect(focus).not.toHaveBeenCalled();
    expect([input.selectionStart, input.selectionEnd]).toEqual([2, 2]);
  });

  it('a press on the input itself is left to the browser', () => {
    const { input } = mountBox();
    expect(press(input).defaultPrevented).toBe(false);
  });

  it('only the main button', () => {
    const { box, input } = mountBox();
    for (const button of [1, 2]) {
      const event = press(box, { button });
      expect(event.defaultPrevented).toBe(false);
      expect(document.activeElement).not.toBe(input);
    }
  });

  it('nothing while disabled', () => {
    const { box, input } = mountBox(undefined, true);
    const event = press(box);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).not.toBe(input);
  });

  it('a press already handled by a part (the clear button) is left alone', () => {
    const { host, input } = mountBox('<span class="own">x</span>');
    host.querySelector('.own')!.addEventListener('mousedown', (event) => event.preventDefault());
    press(host.querySelector('.own')!);
    expect(document.activeElement).not.toBe(input);
  });

  it.each([
    ['a button', '<button type="button">Go</button>', 'button'],
    ['a link', '<a href="#x">Go</a>', 'a'],
    ['an element with a tabindex', '<span tabindex="0">Go</span>', 'span'],
    ['the inside of a button', '<button type="button"><svg></svg></button>', 'svg']
  ])('%s in the suffix keeps its own press', (_name, markup, selector) => {
    const { host, input } = mountBox(markup);
    const event = press(host.querySelector(`.suffix ${selector}`)!);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).not.toBe(input);
  });

  it('a container with a tabindex around the field (a dialog) does not count', () => {
    const dialog = document.createElement('div');
    dialog.tabIndex = -1;
    document.body.append(dialog);
    const { host, box, input } = mountBox();
    dialog.append(host);
    press(box);
    expect(document.activeElement).toBe(input);
  });

  it('no input yet: nothing happens', () => {
    const box = document.createElement('span');
    document.body.append(box);
    let prevented = false;
    box.addEventListener('mousedown', (event) => {
      focusFromBox(event, undefined, false);
      prevented = event.defaultPrevented;
    });
    press(box);
    expect(prevented).toBe(false);
  });
});
