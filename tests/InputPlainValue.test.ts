import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { flushSync } from 'svelte';
import { describe, expect, it } from 'vitest';
import InputPlainValue from './fixtures/InputPlainValue.svelte';

/* specs/input.md, "A plain value": every write of the parent wins, an equal value too; `bind:value` keeps what was typed. */
describe.each(['Input', 'InputTextArea', 'InputPassword', 'InputSearch', 'InputOTP'] as const)('a plain value: %s', (which) => {
  const field = (label: string) => {
    const named = screen.getByLabelText(label);
    return (which === 'InputOTP' ? within(named).getAllByRole('textbox')[0] : named) as HTMLInputElement;
  };
  const type = (label: string) => fireEvent.input(field(label), { target: { value: '7' } });

  it('the text typed for one record does not stay for the next one with an equal value', async () => {
    const { api } = render(InputPlainValue, { props: { which } }).component;
    await type('plain');
    await type('plain named');
    expect(field('plain')).toHaveValue('7');
    flushSync(() => api.nextRecord());
    expect(field('plain')).toHaveValue('');
    expect(field('plain named')).toHaveValue('');
  });

  it('bind:value beside a spread object: the typed text stays when another key of the object changes', async () => {
    const { api } = render(InputPlainValue, { props: { which } }).component;
    await type('bound');
    flushSync(() => api.changeTitle());
    expect(screen.getByLabelText('bound')).toHaveAttribute('title', 'two');
    expect(field('bound')).toHaveValue('7');
    expect(api.getBound()).toBe('7');
  });
});
