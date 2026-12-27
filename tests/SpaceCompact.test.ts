// SpaceCompact and SpaceAddon (specs/space.md, C1, C6 to C10, A1 to A3). Corners, overlap and layers are in e2e/space.spec.ts.
import { render, screen, waitFor } from '@testing-library/svelte';
import axe from 'axe-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SpaceAddon from '../src/lib/Space/SpaceAddon.svelte';
import SpaceCompact from '../src/lib/Space/SpaceCompact.svelte';
import CompactHarness from './fixtures/CompactHarness.svelte';
import CompactPickerHarness from './fixtures/CompactPickerHarness.svelte';

const block = () => screen.getByTestId('block');
const field = (label: string) => screen.getByRole(label === 'Choice' ? 'combobox' : 'textbox', { name: label });
const inputRoot = (element: Element) => element.closest('.ads-input') as HTMLElement;
const selectRoot = () => field('Choice').closest('.ads-select') as HTMLElement;
const button = (name: string) => screen.getByRole('button', { name, hidden: true });

afterEach(() => {
  vi.unstubAllEnvs();
  document.querySelectorAll('.ads-popup, .ads-modal-root').forEach((element) => element.remove());
});

describe('SpaceCompact', () => {
  it('C1: one element; vertical or orientation stack it, block stretches it', async () => {
    const view = render(SpaceCompact, { props: { 'data-testid': 'one' } as never });
    const element = screen.getByTestId('one');
    expect(element.tagName).toBe('DIV');
    expect(element).toHaveClass('ads-space-compact');
    expect(element).not.toHaveClass('ads-space-compact-vertical', 'ads-space-compact-block');
    await view.rerender({ block: true, vertical: true });
    expect(element).toHaveClass('ads-space-compact-vertical', 'ads-space-compact-block');
    await view.rerender({ vertical: true, orientation: 'horizontal' });
    expect(element).not.toHaveClass('ads-space-compact-vertical');
    await view.rerender({ orientation: 'vertical', class: 'mine', style: 'color: red' });
    expect(element).toHaveClass('ads-space-compact-vertical', 'mine');
    expect(element.style.color).toBe('red');
  });

  it('a size or an orientation outside the contract throws', () => {
    expect(() => render(SpaceCompact, { props: { size: 'huge' as never } })).toThrow(/SpaceCompact size must be one of/);
    expect(() => render(SpaceCompact, { props: { orientation: 'row' as never } })).toThrow(/SpaceCompact orientation must be one of/);
  });

  it('C10: every control of the mode knows that it is joined; the same control outside does not', () => {
    render(CompactHarness);
    expect(screen.getByTestId('plain')).toHaveClass('ads-btn-compact');
    expect(inputRoot(field('Text'))).toHaveClass('ads-input-compact');
    expect(inputRoot(screen.getByLabelText('Password'))).toHaveClass('ads-input-compact');
    expect(inputRoot(screen.getByRole('searchbox', { name: 'Search' }))).toHaveClass('ads-input-compact');
    expect(button('Go')).toHaveClass('ads-btn-compact', 'ads-input-search-button');
    expect(inputRoot(field('Area'))).toHaveClass('ads-input-compact');
    expect(selectRoot()).toHaveClass('ads-select-compact');
    expect(screen.getByTestId('addon')).toHaveClass('ads-space-addon-compact');
    expect(screen.getByTestId('outside')).not.toHaveClass('ads-btn-compact');
  });

  it('C8: a control inside the wrapper of a Tooltip is joined', () => {
    render(CompactHarness);
    expect(screen.getByTestId('wrapped').closest('.ads-tooltip-trigger')!.parentElement).toBe(block());
    expect(screen.getByTestId('wrapped')).toHaveClass('ads-btn-compact');
  });

  it('C9, C10: nothing of the mode reaches what a control opens, the parts beside a text, an addon or the code cells', async () => {
    render(CompactHarness, { props: { opened: true } });
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    await waitFor(() => expect(button('In the list')).toBeInTheDocument());
    for (const name of ['Beside the text', 'In the tip', 'In the list', 'In the cell']) {
      expect(button(name), name).not.toHaveClass('ads-btn-compact');
    }
    expect(inputRoot(screen.getByRole('textbox', { name: 'In the dialog', hidden: true }))).not.toHaveClass('ads-input-compact');
    const cells = document.querySelectorAll('.ads-input-otp .ads-input');
    expect(cells).toHaveLength(2);
    for (const cell of cells) expect(cell).not.toHaveClass('ads-input-compact');
    for (const own of document.querySelectorAll('.ads-modal-root .ads-btn')) expect(own).not.toHaveClass('ads-btn-compact');
  });

  it('C7: without a size of the block the controls have their own default', () => {
    render(CompactHarness);
    expect(screen.getByTestId('plain')).toHaveClass('ads-btn-middle');
    expect(inputRoot(field('Text'))).toHaveClass('ads-input-medium');
    expect(selectRoot()).toHaveClass('ads-select-medium');
    expect(screen.getByTestId('addon')).toHaveClass('ads-space-addon-medium');
  });

  it.each([
    ['large', 'large', 'large'],
    ['small', 'small', 'small'],
    ['middle', 'medium', 'middle'],
    ['default', 'medium', 'middle']
  ] as const)('C7, A3: size %s of the block is the size of a control that names none', (size, expected, buttonClass) => {
    render(CompactHarness, { props: { size } });
    expect(screen.getByTestId('plain')).toHaveClass(`ads-btn-${buttonClass}`);
    expect(inputRoot(field('Text'))).toHaveClass(`ads-input-${expected}`);
    expect(inputRoot(screen.getByLabelText('Password'))).toHaveClass(`ads-input-${expected}`);
    expect(inputRoot(screen.getByRole('searchbox', { name: 'Search' }))).toHaveClass(`ads-input-${expected}`);
    expect(button('Go')).toHaveClass(`ads-btn-${buttonClass}`);
    expect(inputRoot(field('Area'))).toHaveClass(`ads-input-${expected}`);
    expect(selectRoot()).toHaveClass(`ads-select-${expected}`);
    expect(screen.getByTestId('addon')).toHaveClass(`ads-space-addon-${expected}`);
    // A control that names a size keeps it.
    expect(screen.getByTestId('own')).toHaveClass('ads-btn-small');
  });

  it('C7: a change of the size of the block reaches the controls', async () => {
    const view = render(CompactHarness, { props: { size: 'small' } });
    await view.rerender({ size: 'large' });
    expect(screen.getByTestId('plain')).toHaveClass('ads-btn-large');
    expect(inputRoot(field('Text'))).toHaveClass('ads-input-large');
    expect(selectRoot()).toHaveClass('ads-select-large');
  });

  it('C6: a block inside a block gives its own controls its direction and size', () => {
    render(CompactHarness);
    expect(screen.getByTestId('nested').parentElement).toBe(block());
    expect(screen.getByTestId('inside')).toHaveClass('ads-btn-compact', 'ads-btn-compact-vertical', 'ads-btn-large');
    expect(screen.getByTestId('plain')).not.toHaveClass('ads-btn-compact-vertical');
  });

  it('A1: a cell outside a block is a plain cell; its attributes are native', () => {
    render(SpaceAddon, { props: { 'data-testid': 'cell', class: 'mine', title: 'Scheme' } as never });
    const cell = screen.getByTestId('cell');
    expect(cell).toHaveClass('ads-space-addon', 'ads-space-addon-medium', 'mine');
    expect(cell).not.toHaveClass('ads-space-addon-compact');
    expect(cell).toHaveAttribute('title', 'Scheme');
  });

  it('C15: a row that is not a block says that a date or time field is in it; a block and a column do not', async () => {
    // The class is what gives a Select the width of its content; the layout itself is in e2e/narrow.spec.ts.
    const fits = () => block().classList.contains('ads-space-compact-fits');
    const view = render(CompactPickerHarness, { props: { block: false } });
    await waitFor(() => expect(fits()).toBe(true));
    for (const props of [{ block: true }, { block: false, vertical: true }, { vertical: false, field: 'none' }] as const) {
      await view.rerender(props);
      await waitFor(() => expect(fits()).toBe(false));
    }
  });

  describe('C17: a block that takes a column on a narrow screen', () => {
    // The class is what the media query of the component reads; the layout itself is in e2e/phone.spec.ts.
    const stacks = () => block().classList.contains('ads-space-compact-stacks');

    for (const kind of ['date', 'dates', 'time', 'times'] as const) {
      it(`${kind}: a block with such a field and three controls`, async () => {
        render(CompactPickerHarness, { props: { field: kind } });
        await waitFor(() => expect(stacks()).toBe(true));
      });
    }

    it('not without a date or time field, with two controls, in a row that is not a block, or in a column already', async () => {
      const view = render(CompactPickerHarness, { props: { field: 'none' } });
      expect(stacks()).toBe(false);
      await view.rerender({ field: 'date', buttons: 1 });
      expect(stacks()).toBe(false);
      await view.rerender({ buttons: 2, block: false });
      expect(stacks()).toBe(false);
      await view.rerender({ block: true, vertical: true });
      expect(stacks()).toBe(false);
      await view.rerender({ vertical: false });
      await waitFor(() => expect(stacks()).toBe(true));
    });

    it('follows the controls: one added or taken away, and the field taken away', async () => {
      const view = render(CompactPickerHarness, { props: { buttons: 1 } });
      await view.rerender({ buttons: 2 });
      await waitFor(() => expect(stacks()).toBe(true));
      await view.rerender({ buttons: 1 });
      await waitFor(() => expect(stacks()).toBe(false));
      await view.rerender({ buttons: 3 });
      await waitFor(() => expect(stacks()).toBe(true));
      await view.rerender({ field: 'none' });
      await waitFor(() => expect(stacks()).toBe(false));
    });
  });

  it('axe: a block of named controls has no violations', async () => {
    const { container } = render(CompactHarness);
    const result = await axe.run(container, { rules: { region: { enabled: false }, 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
});
