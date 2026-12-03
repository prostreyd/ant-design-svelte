// The Pagination: keyboard and focus, the quick jumper, the simple form, `itemRender`, forms (specs/pagination.md, K2, K4, R7, R9, R12,
// R15, D3, P4, P5, P6, P8).
import { fireEvent, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  activate,
  button,
  jumper,
  keydown,
  mount,
  nav,
  next,
  page,
  prev,
  read,
  simpleField,
  state,
  type
} from './paginationHelpers';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const focused = () => document.activeElement as HTMLElement;
const focusedName = () => focused().getAttribute('aria-label') ?? focused().textContent?.trim();
const outside = () => screen.getByTestId('outside');

describe('K2: native buttons', () => {
  it('every control is a button of type button, in the order of reading', async () => {
    mount({ total: 500, current: 10, showSizeChanger: false });
    const controls = [...(nav() as HTMLElement).querySelectorAll('button')];
    expect(controls.map((control) => control.getAttribute('aria-label'))).toEqual([
      'Previous Page',
      'Page 1',
      'Previous 5 Pages',
      'Page 9',
      'Page 10',
      'Page 11',
      'Next 5 Pages',
      'Page 50',
      'Next Page'
    ]);
    expect(controls.every((control) => control.type === 'button' && !control.hasAttribute('tabindex'))).toBe(true);
  });

  it('Enter and Space act', async () => {
    const onchange = vi.fn();
    mount({ total: 500, onchange, showSizeChanger: false });
    page(3).focus();
    await userEvent.keyboard('{Enter}');
    page(4).focus();
    await userEvent.keyboard(' ');
    expect(onchange.mock.calls.map((call) => call[0])).toEqual([3, 4]);
  });
});

describe('K4, P8: focus is not lost', () => {
  it('previous on page 2 becomes disabled: focus moves to the current page', async () => {
    mount({ total: 50, current: 2 });
    await activate(prev());
    expect(focusedName()).toBe('Page 1');
  });

  it('next to the last page: focus moves to the current page', async () => {
    mount({ total: 50, current: 4 });
    await activate(next());
    expect(focusedName()).toBe('Page 5');
  });

  it('a jump control that goes away: focus moves to the current page', async () => {
    mount({ total: 500, current: 6, showSizeChanger: false });
    await activate(button('Previous 5 Pages'));
    expect(focusedName()).toBe('Page 1');
  });

  it('a control that stays keeps focus', async () => {
    mount({ total: 500, showSizeChanger: false });
    await activate(button('Next 5 Pages'));
    expect(focusedName()).toBe('Next 5 Pages');
    await activate(next());
    expect(focusedName()).toBe('Next Page');
  });

  it('a press of the mouse that gives no focus takes none', async () => {
    mount({ total: 50, current: 2 });
    outside().focus();
    await fireEvent.click(prev());
    await tick();
    expect(focused()).toBe(outside());
  });

  it('focus that the application moved on the change is left where it is', async () => {
    mount({ total: 50, current: 2, onchange: () => outside().focus() });
    await activate(prev());
    expect(focused()).toBe(outside());
  });

  it('in the simple form it moves to the field', async () => {
    mount({ total: 50, current: 4, simple: true });
    await activate(next());
    expect(focused()).toBe(simpleField());
  });

  it('in a read only simple form it moves to the control that can still be pressed', async () => {
    mount({ total: 50, current: 4, simple: { readOnly: true } });
    await activate(next());
    expect(focusedName()).toBe('Previous Page');
  });
});

describe('R7: the quick jumper', () => {
  const setup = (props: Record<string, unknown> = {}) => {
    const onchange = vi.fn();
    mount({ total: 500, showQuickJumper: true, showSizeChanger: false, onchange, ...props });
    return onchange;
  };
  const field = () => jumper() as HTMLInputElement;

  it('K5: is named "Go to", with the words around it', () => {
    setup();
    expect(field()).toHaveAccessibleName('Go to');
    expect(field()).toHaveAttribute('inputmode', 'numeric');
    expect(document.querySelector('.ads-pagination-quick-jumper')?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Go to Page');
  });

  it('Enter goes to the page and empties the field', async () => {
    const onchange = setup();
    await type(field(), '7');
    await keydown(field(), 'Enter');
    expect(onchange.mock.calls).toEqual([[7, 10]]);
    expect(field().value).toBe('');
    expect(state()).toBe('7/10');
  });

  it('leaving the field applies it too', async () => {
    const onchange = setup();
    await type(field(), '7');
    await fireEvent.blur(field(), { relatedTarget: outside() });
    expect(onchange).toHaveBeenCalledWith(7, 10);
    expect(field().value).toBe('');
  });

  it('leaving for the size changer applies it: only the controls of the list win over what was typed', async () => {
    const onchange = vi.fn();
    mount({ total: 500, showQuickJumper: true, onchange });
    await type(field(), '7');
    await fireEvent.blur(field(), { relatedTarget: screen.getByRole('combobox') });
    expect(onchange).toHaveBeenCalledWith(7, 10);
  });

  it.each([
    ['999', 50],
    ['99999999999999999999999', 50],
    ['0', 1]
  ])('%s is limited to the range', async (text, expected) => {
    const onchange = setup({ current: 5 });
    await type(field(), text);
    await keydown(field(), 'Enter');
    expect(onchange).toHaveBeenCalledWith(expected, 10);
  });

  it('only digits stay in the field; full-width digits count', async () => {
    setup();
    await type(field(), 'a1b.2-');
    expect(field().value).toBe('12');
    await type(field(), '１３');
    expect(field().value).toBe('13');
  });

  it('an empty field does nothing, and so does the current page (R4)', async () => {
    const onchange = setup({ current: 3 });
    await keydown(field(), 'Enter');
    await type(field(), '3');
    await keydown(field(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
    expect(field().value).toBe('');
  });

  it.each(['3', '03'])('%s is the page itself, however it is written: nothing is reported (R4)', async (text) => {
    const onchange = setup({ current: 3 });
    await type(field(), text);
    await keydown(field(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
  });

  it.each([
    ['0', 1],
    ['999', 50],
    ['51', 50]
  ])('%s on page %s: only the limits give the page that is shown, and it is reported (as React and Vue)', async (text, current) => {
    const onchange = setup({ current });
    await type(field(), text);
    await keydown(field(), 'Enter');
    expect(onchange.mock.calls).toEqual([[current, 10]]);
    expect(state()).toBe(`${current}/10`);
  });

  it('such a number is reported on leaving the field too', async () => {
    const onchange = setup({ current: 50 });
    await type(field(), '999');
    await fireEvent.blur(field(), { relatedTarget: outside() });
    expect(onchange.mock.calls).toEqual([[50, 10]]);
  });

  it('such a number is reported by the button too', async () => {
    const onchange = setup({ current: 50, showQuickJumper: { goButton: true } });
    await type(field(), '999');
    await userEvent.click(button('OK'));
    expect(onchange.mock.calls).toEqual([[50, 10]]);
  });

  it('turned off while a page is typed, it reports nothing', async () => {
    const onchange = vi.fn();
    const view = mount({ total: 500, showQuickJumper: true, showSizeChanger: false, onchange });
    await type(field(), '7');
    await view.rerender({ total: 500, showQuickJumper: true, showSizeChanger: false, onchange, disabled: true });
    await fireEvent.blur(field(), { relatedTarget: null });
    expect(onchange).not.toHaveBeenCalled();
  });

  it('other keys do nothing', async () => {
    const onchange = setup();
    await type(field(), '7');
    await keydown(field(), 'ArrowUp');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('what holds no digit does not replace the number that is there (as React); an erased field stays erased', async () => {
    setup();
    await type(field(), '7');
    await type(field(), 'a');
    expect(field().value).toBe('7');
    await type(field(), '');
    await type(field(), 'x');
    expect(field().value).toBe('');
  });

  it('IME: nothing is filtered or applied during a composition; the end of it is filtered', async () => {
    const onchange = setup();
    field().focus();
    await fireEvent.input(field(), { target: { value: 'ｎa' }, isComposing: true });
    expect(field().value).toBe('ｎa');
    await keydown(field(), 'Enter', { isComposing: true });
    await keydown(field(), 'Enter', { keyCode: 229 });
    expect(onchange).not.toHaveBeenCalled();
    await fireEvent.compositionEnd(field(), { target: { value: '４' } });
    expect(field().value).toBe('4');
    await keydown(field(), 'Enter');
    expect(onchange).toHaveBeenCalledWith(4, 10);
  });

  it('a press on a control of the list wins over a page that was typed', async () => {
    const onchange = setup();
    await type(field(), '7');
    await userEvent.click(page(3));
    expect(onchange.mock.calls).toEqual([[3, 10]]);
    expect(field().value).toBe('');
  });

  it('also where a press gives a button no focus (Safari): the press itself is noticed', async () => {
    vi.useFakeTimers();
    const onchange = setup();
    await type(field(), '7');
    await fireEvent.mouseDown(page(3));
    await fireEvent.blur(field(), { relatedTarget: null });
    expect(onchange).not.toHaveBeenCalled();
    // The press is forgotten after its own task: the next leaving applies again.
    vi.runAllTimers();
    await type(field(), '8');
    await fireEvent.blur(field(), { relatedTarget: null });
    expect(onchange).toHaveBeenCalledWith(8, 10);
  });

  it('a press outside the controls is not a press of them', async () => {
    const onchange = setup();
    await type(field(), '7');
    await fireEvent.mouseDown(document.querySelector('.ads-pagination-quick-jumper') as HTMLElement);
    await fireEvent.blur(field(), { relatedTarget: null });
    expect(onchange).toHaveBeenCalledWith(7, 10);
  });

  describe('goButton (P6)', () => {
    it.each([
      [true, 'OK'],
      ['Jump now', 'Jump now']
    ])('%s is a real button that applies', async (goButton, name) => {
      const onchange = setup({ showQuickJumper: { goButton } });
      await type(field(), '7');
      await userEvent.click(button(name));
      expect(onchange).toHaveBeenCalledWith(7, 10);
      expect(button(name).type).toBe('button');
    });

    it('a snippet is the content of the button', async () => {
      const onchange = vi.fn();
      mount({ total: 500, goAs: true, showSizeChanger: false, onchange });
      await type(field(), '9');
      await userEvent.click(screen.getByTestId('go'));
      expect(onchange).toHaveBeenCalledWith(9, 10);
    });

    it('with a button, leaving the field applies nothing; Enter still does', async () => {
      const onchange = setup({ showQuickJumper: { goButton: true } });
      await type(field(), '7');
      await fireEvent.blur(field(), { relatedTarget: outside() });
      expect(onchange).not.toHaveBeenCalled();
      expect(field().value).toBe('7');
      await keydown(field(), 'Enter');
      expect(onchange).toHaveBeenCalledWith(7, 10);
    });

    it('false is no button', () => {
      setup({ showQuickJumper: { goButton: false } });
      expect(document.querySelector('.ads-pagination-go')).toBeNull();
    });
  });
});

describe('R9: the simple form', () => {
  const setup = (props: Record<string, unknown> = {}) => {
    const onchange = vi.fn();
    mount({ total: 50, current: 2, simple: true, onchange, ...props });
    return onchange;
  };

  it('K5: is a field named "Page" and the number of pages, between previous and next', () => {
    setup();
    expect(simpleField()).toHaveAccessibleName('Page');
    expect(simpleField().value).toBe('2');
    expect(read()).toBe('< / 5 >');
    expect(document.querySelector('.ads-pagination-simple-pager')).toHaveAttribute('title', '2/5');
    expect(nav()).toHaveClass('ads-pagination-simple');
  });

  it('showTitle false leaves the tooltip out', () => {
    setup({ showTitle: false });
    expect(document.querySelector('.ads-pagination-simple-pager')).not.toHaveAttribute('title');
  });

  it('ArrowUp goes to the previous page and ArrowDown to the next', async () => {
    const onchange = setup();
    await keydown(simpleField(), 'ArrowDown');
    await keydown(simpleField(), 'ArrowUp');
    expect(onchange.mock.calls).toEqual([
      [3, 10],
      [2, 10]
    ]);
    expect(simpleField().value).toBe('2');
  });

  it('P4: an arrow on the first or the last page is reported with the page that stays', async () => {
    const onchange = setup({ current: 1 });
    await keydown(simpleField(), 'ArrowUp');
    expect(onchange.mock.calls).toEqual([[1, 10]]);
  });

  it('P4: also on the last page', async () => {
    const onchange = setup({ current: 5 });
    await keydown(simpleField(), 'ArrowDown');
    expect(onchange.mock.calls).toEqual([[5, 10]]);
  });

  it('other keys do nothing', async () => {
    const onchange = setup();
    await keydown(simpleField(), 'PageDown');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('P5: the number is not limited while it is typed; Enter applies it, limited', async () => {
    const onchange = setup();
    await type(simpleField(), '99');
    expect(simpleField().value).toBe('99');
    expect(onchange).not.toHaveBeenCalled();
    await keydown(simpleField(), 'Enter');
    expect(onchange).toHaveBeenCalledWith(5, 10);
    expect(simpleField().value).toBe('5');
  });

  it('leaving the field applies it too (as React)', async () => {
    const onchange = setup();
    await type(simpleField(), '4');
    await fireEvent.blur(simpleField());
    expect(onchange).toHaveBeenCalledWith(4, 10);
  });

  it('Enter and then leaving report once', async () => {
    const onchange = setup();
    await type(simpleField(), '4');
    await keydown(simpleField(), 'Enter');
    await fireEvent.blur(simpleField());
    expect(onchange).toHaveBeenCalledTimes(1);
  });

  it('P4: 0 on the first page gives the page that is shown, and is reported (as React and Vue)', async () => {
    const onchange = setup({ current: 1 });
    await type(simpleField(), '0');
    await keydown(simpleField(), 'Enter');
    expect(onchange.mock.calls).toEqual([[1, 10]]);
    expect(simpleField().value).toBe('1');
  });

  it.each(['6', '99'])('%s on the last page is past it: the field returns to the page and nothing is reported (as React and Vue)', async (text) => {
    const onchange = setup({ current: 5 });
    await type(simpleField(), text);
    await keydown(simpleField(), 'Enter');
    expect(simpleField().value).toBe('5');
    await type(simpleField(), text);
    await fireEvent.blur(simpleField());
    expect(simpleField().value).toBe('5');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('the page itself written with a zero in front reports nothing', async () => {
    const onchange = setup();
    await type(simpleField(), '02');
    await keydown(simpleField(), 'Enter');
    expect(simpleField().value).toBe('2');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('nothing typed, or the number of the page typed again, reports nothing', async () => {
    const onchange = setup();
    await keydown(simpleField(), 'Enter');
    await fireEvent.blur(simpleField());
    await type(simpleField(), '2');
    await keydown(simpleField(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('an empty field returns to the page and reports nothing', async () => {
    const onchange = setup();
    await type(simpleField(), '');
    expect(simpleField().value).toBe('');
    await keydown(simpleField(), 'Enter');
    expect(simpleField().value).toBe('2');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a letter typed over the number leaves it, and nothing is reported', async () => {
    const onchange = setup();
    await type(simpleField(), 'abc');
    expect(simpleField().value).toBe('2');
    await keydown(simpleField(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('with nothing to show, neither the arrows nor a typed number report anything', async () => {
    const onchange = setup({ total: 0, current: 1 });
    await keydown(simpleField(), 'ArrowDown');
    await keydown(simpleField(), 'ArrowUp');
    await type(simpleField(), '5');
    await keydown(simpleField(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
    expect(simpleField().value).toBe('1');
  });

  it('only digits stay in the field', async () => {
    setup();
    await type(simpleField(), '3x');
    expect(simpleField().value).toBe('3');
    await type(simpleField(), '3y');
    expect(simpleField().value).toBe('3');
  });

  it('IME: a composition is left to finish', async () => {
    const onchange = setup();
    simpleField().focus();
    await fireEvent.input(simpleField(), { target: { value: 'ｙ' }, isComposing: true });
    expect(simpleField().value).toBe('ｙ');
    await keydown(simpleField(), 'Enter', { isComposing: true });
    expect(onchange).not.toHaveBeenCalled();
    await fireEvent.compositionEnd(simpleField(), { target: { value: '４' } });
    await keydown(simpleField(), 'Enter');
    expect(onchange).toHaveBeenCalledWith(4, 10);
  });

  it('a press on next after a typed page applies it first, then moves on (as React)', async () => {
    const onchange = setup();
    await type(simpleField(), '3');
    await userEvent.click(next());
    expect(onchange.mock.calls.map((call) => call[0])).toEqual([3, 4]);
  });

  it('a change of the page from outside drops what was typed', async () => {
    const view = mount({ total: 50, current: 2, simple: true });
    await type(simpleField(), '5');
    await view.rerender({ total: 50, current: 3, simple: true } as never);
    expect(simpleField().value).toBe('3');
  });

  it('R10: disabled, the field takes nothing', async () => {
    const onchange = setup({ disabled: true });
    expect(simpleField()).toBeDisabled();
    await keydown(simpleField(), 'ArrowDown');
    await fireEvent.input(simpleField(), { target: { value: '4' } });
    await keydown(simpleField(), 'Enter');
    expect(onchange).not.toHaveBeenCalled();
  });

  it('readOnly draws the page as text; previous and next work', async () => {
    mount({ total: 50, current: 2, simple: { readOnly: true } });
    expect(simpleField()).toBeNull();
    expect(read()).toBe('< 2 / 5 >');
    await userEvent.click(next());
    expect(read()).toBe('< 3 / 5 >');
  });

  it('the size changer and the quick jumper still work', () => {
    mount({ total: 500, simple: true, showQuickJumper: true });
    expect(screen.getByRole('combobox')).toBeTruthy();
    expect(jumper()).not.toBeNull();
  });
});

describe('D3: itemRender', () => {
  it('draws every control with its type, page and state', () => {
    mount({ total: 500, current: 10, itemAs: 'link', showSizeChanger: false });
    const links = [...(nav() as HTMLElement).querySelectorAll('a')];
    expect(links.map((a) => a.dataset.type)).toEqual(['prev', 'page', 'jump-prev', 'page', 'page', 'page', 'jump-next', 'page', 'next']);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['#page-9', '#page-1', '#page-5', '#page-9', '#page-10', '#page-11', '#page-15', '#page-50', '#page-11']);
    const current = links[4];
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveAttribute('aria-label', 'Page 10');
    expect(current.dataset.active).toBe('true');
    expect(current).toHaveClass('ads-pagination-link');
    expect(document.querySelector('.ads-pagination button')).toBeNull();
  });

  it('a link reports the change and is left to navigate', async () => {
    const onchange = vi.fn();
    mount({ total: 50, itemAs: 'link', onchange });
    const link = screen.getByRole('link', { name: 'Page 3' });
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    link.dispatchEvent(event);
    await tick();
    expect(onchange).toHaveBeenCalledWith(3, 10);
    expect(event.defaultPrevented).toBe(false);
  });

  it.each([['metaKey'], ['ctrlKey'], ['shiftKey'], ['altKey']])('a link pressed with %s opens elsewhere and changes nothing here', async (key) => {
    const onchange = vi.fn();
    mount({ total: 50, itemAs: 'link', onchange });
    await fireEvent.click(screen.getByRole('link', { name: 'Page 3' }), { [key]: true });
    expect(onchange).not.toHaveBeenCalled();
    expect(state()).toBe('1/10');
  });

  it('neither does a press of another mouse button', async () => {
    const onchange = vi.fn();
    mount({ total: 50, itemAs: 'link', onchange });
    await fireEvent.click(screen.getByRole('link', { name: 'Page 3' }), { button: 1 });
    expect(onchange).not.toHaveBeenCalled();
  });

  it('a disabled link does not navigate and is out of the Tab order', async () => {
    mount({ total: 50, itemAs: 'link' });
    const back = screen.getByRole('link', { name: 'Previous Page' });
    expect(back).toHaveAttribute('aria-disabled', 'true');
    expect(back).toHaveAttribute('tabindex', '-1');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    back.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(state()).toBe('1/10');
  });

  it('a button may hold content of its own', async () => {
    mount({ total: 50, current: 2, itemAs: 'button' });
    expect(prev().textContent?.trim()).toBe('Back');
    await userEvent.click(prev());
    expect(state()).toBe('1/10');
  });

  it('K4 holds for it too', async () => {
    mount({ total: 50, current: 2, itemAs: 'button' });
    await activate(prev());
    expect(focusedName()).toBe('Page 1');
  });

  it('a disabled link is not what focus moves to', async () => {
    mount({ total: 50, current: 4, itemAs: 'link', simple: { readOnly: true } });
    const forward = screen.getByRole('link', { name: 'Next Page' });
    await activate(forward);
    expect(focusedName()).toBe('Previous Page');
  });
});

describe('R15: inside a form', () => {
  it('no control submits it, and Enter in the fields does not either', async () => {
    const onsubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    mount({ total: 500, showQuickJumper: { goButton: true }, showSizeChanger: false, onsubmit });
    await userEvent.click(next());
    await userEvent.click(button('Next 5 Pages'));
    await userEvent.type(jumper() as HTMLInputElement, '3{Enter}');
    await userEvent.click(button('OK'));
    expect(onsubmit).not.toHaveBeenCalled();
  });

  it('nor does Enter on a size changer that searches', async () => {
    mount({ total: 500, showSizeChanger: { showSearch: true } });
    const search = screen.getByRole('combobox') as HTMLInputElement;
    search.focus();
    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    search.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    // Only Enter is held back: a typed letter goes through to the search.
    const letter = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
    search.dispatchEvent(letter);
    expect(letter.defaultPrevented).toBe(false);
  });

  it('neither does the field of the simple form', async () => {
    const onsubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    mount({ total: 50, simple: true, onsubmit });
    await userEvent.type(simpleField(), '{Backspace}3{Enter}');
    expect(onsubmit).not.toHaveBeenCalled();
    expect(state()).toBe('3/10');
  });

  it('nor a button of itemRender written without a type', async () => {
    const onsubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    mount({ total: 50, itemAs: 'bare', onsubmit });
    await userEvent.click(page(3));
    expect(onsubmit).not.toHaveBeenCalled();
    expect(state()).toBe('3/10');
  });
});
