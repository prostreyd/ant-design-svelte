/**
 * A text field whose edits are more than a text: they open a panel, and leaving the field takes what was typed or drops it (the
 * search of `Select`, the fields of the pickers and of `Pagination`). What was typed before hydration (specs/input.md, "Typed before
 * hydration") is then given to it as the events it had no listener for.
 */
import { onMount, tick } from 'svelte';
import { earlyText } from './early.js';

/** Runs once the fields around are bound too, and before the browser draws the page; not when the component has gone by then. */
export function onceBound(run: () => void): void {
  onMount(() => {
    let here = true;
    void tick().then(() => {
      if (here) run();
    });
    return () => {
      here = false;
    };
  });
}

/**
 * Sends the events of an edit: the focus, the text and, when the user has gone on to something else, the leaving. `last` is false
 * for a field that has another one beside it, edited after it: the focus went there and stayed inside.
 */
function replay(control: HTMLElement, last: boolean): void {
  const now = document.activeElement;
  control.dispatchEvent(new FocusEvent('focus'));
  control.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
  control.dispatchEvent(new Event('input', { bubbles: true }));
  if (now === control) return;
  control.dispatchEvent(new FocusEvent('blur', { relatedTarget: now }));
  if (last) control.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: now }));
}

/** The text typed into a field before hydration: `text` is shown until the field has taken it. Called while the component initializes. */
export function createEarlyEdit(uid: string, control: () => HTMLElement | undefined) {
  let text = $state(earlyText(uid));

  return {
    get text() {
      return text;
    },
    /** Gives the text to the field, as the edit it was. */
    take(last = true): void {
      if (text === undefined) return;
      replay(control() as HTMLElement, last);
      text = undefined;
    }
  };
}
