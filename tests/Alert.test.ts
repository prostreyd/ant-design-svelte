import { fireEvent, render, screen } from '@testing-library/svelte';
import axe from 'axe-core';
import { createRawSnippet, tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Alert from '../src/lib/Alert/Alert.svelte';
import type { AlertProps } from '../src/lib/Alert/types';
import { Alert as Exported, AlertErrorBoundary } from '../src/lib/index';
import AlertBoundaryHarness from './fixtures/AlertBoundaryHarness.svelte';
import ConfigWrap from './fixtures/ConfigWrap.svelte';

// The items of specs/alert.md. The sizes, the first line, the press area and the frames of the leave are in e2e/alert.spec.ts.

const raw = (html: string) => createRawSnippet(() => ({ render: () => html }));
const root = () => document.querySelector('.ads-alert') as HTMLElement;
const part = (name: string) => document.querySelector(`.ads-alert-${name}`) as HTMLElement;
const cross = () => screen.getByRole('button');
/** The component's own classes; Svelte adds a generated scoping class that tests ignore. */
const appClasses = (element: Element) => [...element.classList].filter((name) => name.startsWith('ads-'));
const show = (props: AlertProps & Record<string, unknown> = {}) => render(Alert, { props: { title: 'Saved', ...props } });
const provided = (alert: Record<string, unknown>, props: AlertProps = {}, more: Record<string, unknown> = {}) =>
  render(ConfigWrap, { props: { component: Alert as never, props: { title: 'Saved', ...props }, config: { alert, ...more } } });
const drawing = () => part('icon').querySelector('svg')!.innerHTML;
const TYPES = ['success', 'info', 'warning', 'error'] as const;

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  delete (Element.prototype as Partial<Element>).animate;
});

describe('Alert: the box', () => {
  it('A1: a div with the parts icon, section, actions and close in this order', () => {
    show({ description: 'More', showIcon: true, action: 'Undo', closable: true, id: 'a' });
    expect(Exported).toBe(Alert);
    expect(root().tagName).toBe('DIV');
    expect(root()).toHaveAttribute('id', 'a');
    expect([...root().children].map((child) => appClasses(child)[0])).toEqual([
      'ads-alert-icon',
      'ads-alert-section',
      'ads-alert-actions',
      'ads-alert-close'
    ]);
    expect(part('section')).toContainElement(part('title'));
    expect(part('section')).toContainElement(part('description'));
  });

  it('A2: type sets the class; the default is info', async () => {
    const view = show();
    expect(root()).toHaveClass('ads-alert-info');
    for (const type of TYPES) {
      await view.rerender({ type });
      expect(root()).toHaveClass(`ads-alert-${type}`);
    }
  });

  it('A2: a wrong type throws, and is info in production (warning in a banner)', async () => {
    expect(() => show({ type: 'danger' as never })).toThrow(/Alert: type must be one of/);
    document.body.innerHTML = '';
    vi.stubEnv('NODE_ENV', 'production');
    const view = show({ type: 'danger' as never });
    expect(root()).toHaveClass('ads-alert-info');
    await view.rerender({ banner: true });
    expect(root()).toHaveClass('ads-alert-warning');
  });

  it('A3: showIcon draws a mark of the type, another one for each type; without it there is none, also with an icon', async () => {
    const view = show({ icon: '!' });
    expect(part('icon')).toBeNull();
    await view.rerender({ showIcon: true, icon: undefined });
    const marks = new Set<string>();
    for (const type of TYPES) {
      await view.rerender({ type });
      marks.add(drawing());
    }
    expect(marks.size).toBe(4);
  });

  it('A3: icon replaces the mark: a text, a number or a snippet', async () => {
    const view = show({ showIcon: true, icon: '!' });
    expect(part('icon').textContent).toContain('!');
    await view.rerender({ icon: 0 });
    expect(part('icon').textContent).toContain('0');
    await view.rerender({ icon: raw('<b data-testid="own">i</b>') });
    expect(part('icon')).toContainElement(screen.getByTestId('own'));
    expect(part('icon').querySelector('svg')).toBeNull();
  });

  it('A4: a description switches to the large layout', async () => {
    const view = show();
    expect(root()).not.toHaveClass('ads-alert-with-description');
    await view.rerender({ description: raw('<p>More</p>') });
    expect(root()).toHaveClass('ads-alert-with-description');
    expect(part('description')).toHaveTextContent('More');
  });

  it('A6: action takes a text or a snippet', async () => {
    const view = show({ action: 'Undo' });
    expect(part('actions')).toHaveTextContent('Undo');
    await view.rerender({ action: raw('<button type="button">Retry</button>') });
    expect(part('actions')).toContainElement(screen.getByRole('button', { name: 'Retry' }));
  });

  it('A7: banner shows an icon and is a warning; an explicit value wins', async () => {
    const view = show({ banner: true });
    expect(root()).toHaveClass('ads-alert-banner', 'ads-alert-warning');
    expect(part('icon')).not.toBeNull();
    await view.rerender({ type: 'error', showIcon: false });
    expect(root()).toHaveClass('ads-alert-error');
    expect(part('icon')).toBeNull();
  });

  it('A8: variant; a wrong one throws, and is outlined in production', async () => {
    const view = show();
    expect(root()).toHaveClass('ads-alert-outlined');
    await view.rerender({ variant: 'filled' });
    expect(root()).toHaveClass('ads-alert-filled');
    view.unmount();
    expect(() => show({ variant: 'solid' as never })).toThrow(/Alert: variant must be one of/);
    document.body.innerHTML = '';
    vi.stubEnv('NODE_ENV', 'production');
    show({ variant: 'solid' as never });
    expect(root()).toHaveClass('ads-alert-outlined');
  });

  it('A11: 0 is drawn; an empty title draws no title part and keeps the type word', async () => {
    const view = show({ title: 0, description: 0 });
    expect(part('title')).toHaveTextContent('0');
    expect(part('description')).toHaveTextContent('0');
    await view.rerender({ title: '', description: undefined });
    expect(part('title')).toBeNull();
    expect(part('section')).toHaveTextContent('Info:');
  });

  it('A12: classNames and styles reach the seven parts', () => {
    const names = ['root', 'icon', 'section', 'title', 'description', 'actions', 'close'] as const;
    show({
      description: 'More',
      showIcon: true,
      action: 'Undo',
      closable: true,
      style: 'color: red',
      class: 'own',
      classNames: Object.fromEntries(names.map((name) => [name, `x-${name}`])),
      styles: Object.fromEntries(names.map((name) => [name, { '--n': name }]))
    });
    for (const name of names) {
      const element = name === 'root' ? root() : part(name);
      expect(element).toHaveClass(`x-${name}`);
      expect(element.style.getPropertyValue('--n')).toBe(name);
    }
    expect(root()).toHaveClass('own');
    expect(root().getAttribute('style')).toMatch(/^color: red; --n: root;?$/);
  });

  it('A13: a change of the texts updates the same element', async () => {
    const view = show();
    const before = root();
    await view.rerender({ title: 'Deleted', closable: true, banner: true });
    expect(root()).toBe(before);
    expect(part('title')).toHaveTextContent('Deleted');
    expect(cross()).toBeInTheDocument();
  });
});

describe('Alert: closing', () => {
  it('A9: closable draws a button named Close; an object sets the name and the icon', async () => {
    const view = show();
    expect(screen.queryByRole('button')).toBeNull();
    await view.rerender({ closable: true });
    expect(cross()).toHaveAttribute('type', 'button');
    expect(cross()).toHaveAccessibleName('Close');
    await view.rerender({ closable: { 'aria-label': 'Hide the note' } });
    expect(cross()).toHaveAccessibleName('Hide the note');
    await view.rerender({ closable: { closeIcon: raw('<i>x</i>') } });
    expect(cross().querySelector('i')).not.toBeNull();
    expect(cross()).toHaveAccessibleName('Close');
    await view.rerender({ closable: null as never });
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('A9: a text in place of the cross is the name of the button, unless a name is given', async () => {
    const view = show({ closable: { closeIcon: 'Got it' } });
    expect(cross()).not.toHaveAttribute('aria-label');
    expect(cross().textContent).toContain('Got it');
    await view.rerender({ closable: { closeIcon: 'Got it', 'aria-label': 'Got it, hide' } });
    expect(cross()).toHaveAccessibleName('Got it, hide');
  });

  it('A9: a disabled button closes nothing, also for a click sent by a script', async () => {
    const onclose = vi.fn();
    show({ closable: { disabled: true }, onclose });
    expect(cross()).toBeDisabled();
    cross().removeAttribute('disabled');
    await fireEvent.click(cross());
    expect(onclose).not.toHaveBeenCalled();
    expect(root()).not.toBeNull();
  });

  it('A10: a press calls onclose with the event, removes the alert, then calls onafterclose', async () => {
    const calls: string[] = [];
    const onclose = vi.fn((event: MouseEvent) => calls.push(`${event.type} ${root() !== null}`));
    show({ closable: true, onclose, onafterclose: () => calls.push('after') });
    await fireEvent.click(cross());
    await vi.waitFor(() => expect(root()).toBeNull());
    expect(calls).toEqual(['click true', 'after']);
  });

  it('A10: preventDefault keeps the alert, and a later press can close it', async () => {
    let keep = true;
    const onafterclose = vi.fn();
    show({ closable: true, onafterclose, onclose: (event: MouseEvent) => keep && event.preventDefault() });
    await fireEvent.click(cross());
    await tick();
    expect(root()).not.toBeNull();
    expect(onafterclose).not.toHaveBeenCalled();
    keep = false;
    await fireEvent.click(cross());
    await vi.waitFor(() => expect(root()).toBeNull());
  });

  /** An animation the test ends by hand. */
  const animated = () => {
    let end!: () => void;
    let fail!: () => void;
    const finished = new Promise<void>((resolve, reject) => {
      end = resolve;
      fail = () => reject(new Error('cancelled'));
    });
    const animate = vi.fn(() => ({ finished }));
    Element.prototype.animate = animate as never;
    return { animate, end: () => end(), fail: () => fail() };
  };

  it('A10: the alert stays until the leave has ended; a second press does nothing', async () => {
    const motion = animated();
    const onclose = vi.fn();
    const onafterclose = vi.fn();
    show({ closable: true, onclose, onafterclose });
    await fireEvent.click(cross());
    await fireEvent.click(cross());
    expect(onclose).toHaveBeenCalledTimes(1);
    expect(motion.animate).toHaveBeenCalledTimes(1);
    expect(root()).not.toBeNull();
    expect(onafterclose).not.toHaveBeenCalled();
    motion.end();
    await vi.waitFor(() => expect(root()).toBeNull());
    expect(onafterclose).toHaveBeenCalledTimes(1);
  });

  it('A10: a cancelled leave still removes the alert', async () => {
    const motion = animated();
    show({ closable: true });
    await fireEvent.click(cross());
    motion.fail();
    await vi.waitFor(() => expect(root()).toBeNull());
  });

  it('A10: an alert the owner removed during the leave does not call onafterclose', async () => {
    const motion = animated();
    const onafterclose = vi.fn();
    const view = show({ closable: true, onafterclose });
    await fireEvent.click(cross());
    view.unmount();
    motion.end();
    await new Promise((resolve) => setTimeout(resolve));
    expect(onafterclose).not.toHaveBeenCalled();
  });
});

describe('Alert: accessibility', () => {
  it('role: error and warning are alerts, success and info are statuses; a role of the owner wins', async () => {
    const view = show();
    for (const [type, role] of [['error', 'alert'], ['warning', 'alert'], ['success', 'status'], ['info', 'status']] as const) {
      await view.rerender({ type });
      expect(root()).toHaveAttribute('role', role);
    }
    await view.rerender({ role: 'note' });
    expect(root()).toHaveAttribute('role', 'note');
  });

  it('type word: read before the title, set by labels, removed by an empty one', async () => {
    const view = show({ type: 'error', title: 'Upload failed' });
    expect(root().textContent!.replace(/\s+/g, ' ').trim()).toBe('Error: Upload failed');
    await view.rerender({ labels: { error: 'Failure' } });
    expect(part('word')).toHaveTextContent('Failure:');
    await view.rerender({ labels: { error: '' } });
    expect(part('word')).toBeNull();
  });

  it('icon: hidden from a screen reader', () => {
    show({ showIcon: true });
    expect(part('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('axe: every type and form has no violation', async () => {
    const action = raw('<button type="button">Undo</button>');
    for (const type of TYPES) show({ type, showIcon: true, description: 'More', closable: true, action });
    show({ banner: true });
    show({ variant: 'filled', closable: { closeIcon: 'Got it' } });
    const result = await axe.run(document.body, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } }
    });
    expect(result.violations.map((violation) => violation.id)).toEqual([]);
  });
});

describe('Alert: A14 the settings of ConfigProvider', () => {
  it('A14: an icon per type, only with showIcon; the own icon wins', async () => {
    const icons = { successIcon: 's', infoIcon: 'i', warningIcon: 'w', errorIcon: 'e' };
    const view = provided(icons);
    expect(part('icon')).toBeNull();
    for (const type of TYPES) {
      await view.rerender({ props: { props: { title: 'Saved', showIcon: true, type } } });
      expect(part('icon').textContent).toContain(type[0]);
    }
    await view.rerender({ props: { props: { title: 'Saved', showIcon: true, icon: 'own' } } });
    expect(part('icon').textContent).toContain('own');
  });

  it('A14: closeIcon changes the cross and does not show it; the own one wins', async () => {
    const view = provided({ closeIcon: 'Hide' });
    expect(screen.queryByRole('button')).toBeNull();
    await view.rerender({ props: { props: { title: 'Saved', closable: true } } });
    expect(cross().textContent).toContain('Hide');
    expect(cross()).not.toHaveAttribute('aria-label');
    await view.rerender({ props: { props: { title: 'Saved', closable: { closeIcon: 'Mine' } } } });
    expect(cross().textContent).toContain('Mine');
  });

  it('A14: closable of the provider: its name and disabled stay under an own closable; false hides it', async () => {
    const view = provided({ closable: { 'aria-label': 'Dismiss', disabled: true } });
    expect(cross()).toHaveAccessibleName('Dismiss');
    expect(cross()).toBeDisabled();
    await view.rerender({ props: { props: { title: 'Saved', closable: { closeIcon: 'Mine', disabled: false } } } });
    expect(cross()).toBeEnabled();
    expect(cross()).not.toHaveAttribute('aria-label');
    await view.rerender({ props: { props: { title: 'Saved', closable: false } } });
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('A14: the words of the language; labels wins', async () => {
    const locale = { alert: { error: 'Ошибка', close: 'Закрыть' } };
    const view = provided({}, { type: 'error', closable: true }, { locale });
    expect(part('word')).toHaveTextContent('Ошибка:');
    expect(cross()).toHaveAccessibleName('Закрыть');
    await view.rerender({ props: { props: { type: 'error', labels: { error: 'Сбой' } } } });
    expect(part('word')).toHaveTextContent('Сбой:');
  });
});

describe('AlertErrorBoundary', () => {
  it('E1: draws the content, and an error alert in its place when it fails; the rest of the page stays', () => {
    const { unmount } = render(AlertBoundaryHarness, { props: { ok: true } });
    expect(screen.getByTestId('report')).toHaveTextContent('Report');
    expect(root()).toBeNull();
    unmount();
    render(AlertBoundaryHarness);
    expect(screen.queryByTestId('report')).toBeNull();
    expect(screen.getByText('Page')).toBeInTheDocument();
    expect(root()).toHaveClass('ads-alert-error');
  });

  it('E1: a failure of a later update is caught too', async () => {
    render(AlertBoundaryHarness, { props: { ok: true } });
    await fireEvent.click(screen.getByRole('button', { name: 'Break' }));
    expect(part('title')).toHaveTextContent('Report failed');
  });

  it('E2: the title is the message of the error, or what was thrown; an own title wins', () => {
    const shown = (props: Record<string, unknown>) => {
      document.body.innerHTML = '';
      render(AlertBoundaryHarness, { props });
      return part('title').textContent;
    };
    expect(shown({})).toBe('Report failed');
    expect(shown({ thrown: 'plain text' })).toBe('plain text');
    expect(shown({ thrown: { message: 'from a server' } })).toBe('from a server');
    expect(shown({ thrown: null })).toBe('null');
    expect(shown({ thrown: new TypeError('') })).toBe('TypeError');
    expect(shown({ props: { title: 'No report today' } })).toBe('No report today');
  });

  it('E3: the stack is shown outside production only; an own description wins', () => {
    const first = render(AlertBoundaryHarness);
    expect(part('stack').textContent).toMatch(/^at /);
    expect(part('description')).toContainElement(part('stack'));
    first.unmount();
    const second = render(AlertBoundaryHarness, { props: { props: { description: 'Try later' } } });
    expect(part('description')).toHaveTextContent(/^Try later$/);
    second.unmount();
    vi.stubEnv('NODE_ENV', 'production');
    render(AlertBoundaryHarness);
    expect(part('description')).toBeNull();
    expect(part('title')).toHaveTextContent('Report failed');
  });

  it('E3: the stack does not repeat what the title says, in the format of every engine', () => {
    const stackOf = (message: unknown, stack: string, props = {}, name = 'Error') => {
      document.body.innerHTML = '';
      render(AlertBoundaryHarness, { props: { thrown: { name, message, stack }, props } });
      return part('stack')?.textContent;
    };
    const calls = '    at draw (a.js:1:2)\n    at run (b.js:3:4)';
    const plain = 'at draw (a.js:1:2)\nat run (b.js:3:4)';
    expect(stackOf('Broken', `Error: Broken\n${calls}`)).toBe(plain);
    expect(stackOf('Two\nlines', `TypeError: Two\nlines\n${calls}`)).toBe(plain);
    // Firefox and Safari: the calls alone, with a line break at the end.
    expect(stackOf('Broken', 'draw@a.js:1:2\nrun@b.js:3:4\n')).toBe('draw@a.js:1:2\nrun@b.js:3:4');
    // The message is part of the name of a call, not the first line.
    expect(stackOf('draw', 'draw@a.js:1:2\n')).toBe('draw@a.js:1:2');
    // Nothing but the message: no empty description.
    expect(stackOf('Broken', 'Error: Broken')).toBeUndefined();
    // Under an own title the message is still needed, also where the stack has none.
    expect(stackOf('Broken', `Error: Broken\n${calls}`, { title: 'No report' })).toBe(`Error: Broken\n${plain}`);
    expect(stackOf('Broken', 'draw@a.js:1:2\n', { title: 'No report' }, 'TypeError')).toBe('TypeError: Broken\ndraw@a.js:1:2');
    // A plain object from a server has no name.
    expect(stackOf('Broken', 'draw@a.js:1:2', { title: 'No report' }, '')).toBe('Error: Broken\ndraw@a.js:1:2');
  });

  it('E3: the stack is a named place that Tab reaches, without accessibility faults', async () => {
    render(AlertBoundaryHarness);
    expect(screen.getByRole('group', { name: 'Stack trace' })).toBe(part('stack'));
    expect(part('stack')).toHaveAttribute('tabindex', '0');
    const { violations } = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
    expect(violations).toEqual([]);
  });

  it('E6: the alert has the icon of an error, also in production; a provider replaces it', () => {
    const first = render(AlertBoundaryHarness);
    expect(part('icon').querySelector('svg')).not.toBeNull();
    first.unmount();
    vi.stubEnv('NODE_ENV', 'production');
    render(AlertBoundaryHarness, { props: { config: { alert: { errorIcon: '!' } } } });
    expect(part('icon')).toHaveTextContent('!');
  });

  it('E4: onerror gets the error, and a function that draws the content again', async () => {
    const onerror = vi.fn();
    const thrown = new Error('Once');
    const view = render(AlertBoundaryHarness, { props: { thrown, props: { onerror } } });
    await vi.waitFor(() => expect(onerror).toHaveBeenCalledTimes(1));
    expect(onerror.mock.calls[0]![0]).toBe(thrown);
    await view.rerender({ ok: true });
    (onerror.mock.calls[0]![1] as () => void)();
    await tick();
    expect(screen.getByTestId('report')).toBeInTheDocument();
    expect(root()).toBeNull();
  });

  it('E1: the settings of a provider reach its alert; without content it draws nothing', () => {
    render(AlertBoundaryHarness, { props: { config: { alert: { variant: 'filled' } } } });
    expect(root()).toHaveClass('ads-alert-filled');
    document.body.innerHTML = '';
    render(AlertErrorBoundary);
    expect(document.body.textContent).toBe('');
  });
});
