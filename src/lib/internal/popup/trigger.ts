/**
 * The trigger of a popup that wraps its child (Tooltip, Dropdown, Popover): which element of the wrapper is the trigger,
 * which element of it takes focus, and the attributes the popup puts on that element (specs/popup.md, "The trigger").
 *
 * The wrapper has no box (`display: contents`) and carries `data-ads-trigger`. A wrapper inside a wrapper (a Tooltip
 * around a Popover around a button) is looked through, so every popup finds the same button.
 */
import type { Attachment } from 'svelte/attachments';
import { isProduction } from '../env.js';
import { focusableIn } from '../overlay/focus.js';

/** The attribute every trigger wrapper carries. */
export const TRIGGER_WRAPPER = 'data-ads-trigger';

export interface TriggerElements {
  /** The first element of the wrapper: what the panel is placed next to. */
  element: HTMLElement | null;
  /** What takes focus in it: the element itself, else the first element inside that can, else `null`. */
  focusTarget: HTMLElement | null;
}

/**
 * The first element of `wrapper`, looking through the wrappers of other popups. It may be an `<svg>`, which is no
 * `HTMLElement` but has all that a trigger is asked for: a rectangle, attributes, events and focus.
 */
export function firstElementIn(wrapper: HTMLElement): HTMLElement | null {
  let node = wrapper.firstElementChild;
  while (node?.hasAttribute(TRIGGER_WRAPPER)) node = node.firstElementChild;
  return node as HTMLElement | null;
}

/** The element of `element` that takes focus, else `element` itself: where a description or a state is announced. */
export function focusTargetOrSelf(element: HTMLElement): HTMLElement {
  return focusableIn(element) ?? element;
}

/**
 * An attachment for the wrapper: reports the trigger now and every time it may have changed (an `{#if}` swaps the child,
 * a list re-renders, a link gets its `href`, an element gets a `tabindex`). Warns in development when the child is text.
 */
export function trackTrigger(component: string, onread: (trigger: TriggerElements) => void): Attachment<HTMLElement> {
  return (wrapper) => {
    const read = () => {
      const element = firstElementIn(wrapper);
      onread({ element, focusTarget: element ? focusableIn(element) : null });
      if (!element && !isProduction() && wrapper.textContent?.trim()) {
        console.warn(`${component}: the child must be one element; a text-only child cannot be a trigger.`);
      }
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(wrapper, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'tabindex'] });
    return () => observer.disconnect();
  };
}

export interface LinkedAttributes {
  /** Set only when the element has none of its own (an empty `id` is none); taken away again if it still has our value. */
  set?: ReadonlyArray<readonly [name: string, value: string]>;
  /** An id added to a list of ids (`aria-describedby`), next to the ids already there; taken away again on its own. */
  add?: ReadonlyArray<readonly [name: string, id: string]>;
}

/**
 * Puts attributes on the trigger until the returned function is called. What the consumer set is kept, and a rewrite of the
 * attributes by the consumer's own markup is repaired.
 */
export function linkAttributes(target: HTMLElement, { set = [], add = [] }: LinkedAttributes): () => void {
  const missing = (name: string) => (name === 'id' ? !target.id : !target.hasAttribute(name));
  const ours = set.filter(([name]) => missing(name));
  const ids = (name: string) => (target.getAttribute(name) ?? '').split(/\s+/).filter(Boolean);
  const apply = () => {
    for (const [name, value] of ours) if (missing(name)) target.setAttribute(name, value);
    for (const [name, id] of add) {
      const list = ids(name);
      if (!list.includes(id)) target.setAttribute(name, [...list, id].join(' '));
    }
  };
  apply();
  const watched = [...ours, ...add].map(([name]) => name);
  const observer = new MutationObserver(apply);
  if (watched.length > 0) observer.observe(target, { attributes: true, attributeFilter: watched });
  return () => {
    observer.disconnect();
    for (const [name, value] of ours) if (target.getAttribute(name) === value) target.removeAttribute(name);
    for (const [name, id] of add) {
      const rest = ids(name).filter((each) => each !== id);
      if (rest.length > 0) target.setAttribute(name, rest.join(' '));
      else target.removeAttribute(name);
    }
  };
}
