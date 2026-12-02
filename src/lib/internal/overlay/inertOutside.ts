/** The attribute that keeps an element out of `hideOutside`: it is not part of the layer, but it must stay reachable. */
export const KEEP_ATTRIBUTE = 'data-ads-overlay-keep';

/** Elements that are never on screen and need no mark. */
const NOT_RENDERED = new Set(['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE', 'NOSCRIPT', 'META']);

/** What an element looked like before the first layer hid it, and which layers hold it hidden. */
interface Hold {
  /** The layers (numbered in the order they opened) that put the element out of reach. */
  holders: Set<number>;
  /** The layers that were opened after every layer that held the element then: for them it is a part of the layer, not of the page behind. */
  revealers: Set<number>;
  wasInert: boolean;
  ariaHidden: string | null;
  /** `inert` (and `aria-hidden` where the engine does not know `inert`) is written on the element now. */
  applied: boolean;
  /** `aria-hidden` was written because the engine does not know `inert`. */
  wroteAria: boolean;
}

const holds = new Map<Element, Hold>();
let lastLayer = 0;

/** `inert` is known to the engine (Chromium 102, Firefox 112, Safari 15.5); below that the attribute does nothing. */
const supportsInert = (): boolean => 'inert' in HTMLElement.prototype;

/** The element is out of reach while some layer holds it that was opened after the last layer that revealed it (or after none). */
const isHidden = (hold: Hold): boolean => Math.max(0, ...hold.holders) > Math.max(0, ...hold.revealers);

/** Writes, or takes away, what makes the element out of reach, as the holds say. */
function apply(element: Element, hold: Hold): void {
  const hidden = isHidden(hold);
  if (hidden === hold.applied) return;
  hold.applied = hidden;
  if (hidden) {
    if (!hold.wasInert) element.setAttribute('inert', '');
    if (!supportsInert()) {
      element.setAttribute('aria-hidden', 'true');
      hold.wroteAria = true;
    }
  } else {
    if (!hold.wasInert) element.removeAttribute('inert');
    if (hold.wroteAria) {
      if (hold.ariaHidden === null) element.removeAttribute('aria-hidden');
      else element.setAttribute('aria-hidden', hold.ariaHidden);
      hold.wroteAria = false;
    }
  }
}

function hide(element: Element, layer: number): void {
  let hold = holds.get(element);
  if (!hold) {
    hold = { holders: new Set(), revealers: new Set(), wasInert: element.hasAttribute('inert'), ariaHidden: element.getAttribute('aria-hidden'), applied: false, wroteAria: false };
    holds.set(element, hold);
  }
  hold.holders.add(layer);
  apply(element, hold);
}

/** An element that a layer below holds out of reach is part of this layer when this one opens: only a layer opened after it hides it again. */
function reveal(element: Element, layer: number): boolean {
  const hold = holds.get(element);
  if (!hold) return false;
  hold.revealers.add(layer);
  apply(element, hold);
  return true;
}

/** A layer lets go of an element, as a holder or as a revealer. */
function release(element: Element, layer: number): void {
  const hold = holds.get(element);
  if (!hold) return;
  hold.holders.delete(layer);
  hold.revealers.delete(layer);
  apply(element, hold);
  if (hold.holders.size === 0) holds.delete(element);
}

/**
 * Puts everything outside `scope` out of reach of the keyboard, the pointer and assistive technology while a layer is open
 * (specs/overlay.md, O2): the siblings of `scope` and of each of its ancestors, up to the body, get `inert`, and
 * `aria-hidden="true"` as well where the engine does not know `inert`.
 *
 * An element that was already inert or `aria-hidden` gets its own value back. A hold is counted per element, so layers may
 * close in any order. What is added to the page after the call (the list of a Select, a Tooltip) is not touched: it comes
 * from inside the layer. An element with `data-ads-overlay-keep` is never touched.
 *
 * A layer that already stands in the page when another one opens (a nested Drawer, a Modal opened from a Drawer, kept hidden
 * after its last use) is put out of reach with the rest, and **opens from inside** the layer that holds it: so the layer
 * itself and its ancestors, when they are held, are given back for as long as this layer is open, unless a layer that opens
 * after it holds them again (specs/overlay.md, O2). Returns the function that lets go.
 */
export function hideOutside(scope: HTMLElement): () => void {
  const layer = ++lastLayer;
  const touched: Element[] = [];
  for (let node: HTMLElement = scope; node !== document.body && node.parentElement; node = node.parentElement) {
    if (reveal(node, layer)) touched.push(node);
    for (const sibling of Array.from(node.parentElement.children)) {
      if (sibling === node || NOT_RENDERED.has(sibling.tagName) || sibling.hasAttribute(KEEP_ATTRIBUTE)) continue;
      hide(sibling, layer);
      touched.push(sibling);
    }
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    for (const element of touched) release(element, layer);
  };
}
