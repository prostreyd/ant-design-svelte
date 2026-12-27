/**
 * The registry of open popups (specs/popup.md, R9 and R13).
 *
 * It owns the two document listeners every popup needs, so that there is one of each however many popups
 * are open: a press outside closes the popups it is outside of, and Escape closes the topmost one only.
 * A popup opened from inside another popup (a Select inside a Popover) is its child: a press in the child
 * is inside the parent as well, so the parent stays open while the child is used.
 *
 * A mouse or a pen presses on `pointerdown`. A finger is decided when it comes up, and only if it was a tap:
 * a finger that goes down may be about to scroll the page, and closing at that moment would close the popup
 * under the user's hand (decision 14).
 */

export type DismissReason = 'outsidePress' | 'escape';

export interface Layer {
  /** Unique id of the popup. */
  id: string;
  /** The positioned panel, or `null` while it does not exist. */
  panel: () => HTMLElement | null;
  /** The element the popup is anchored to, or `null` for a point or no anchor. A press on it is not outside. */
  anchor: () => HTMLElement | null;
  /**
   * Another element the popup belongs to: the trigger of a popup placed at a point or at another element. A press on it is
   * not outside either.
   */
  owner?: () => HTMLElement | null;
  /** Whether an outside press closes this popup. */
  outsidePress: () => boolean;
  /** Whether Escape closes this popup. */
  escape: () => boolean;
  /** Ask the popup to close. The popup decides (a controlled popup may refuse). */
  dismiss: (reason: DismissReason) => void;
}

const stack: Layer[] = [];
/** When each popup joined, on the clock of `event.timeStamp`. */
const joined = new WeakMap<Layer, number>();

/** The open popups, the oldest first. The last one is the topmost. */
export function openLayers(): readonly Layer[] {
  return stack;
}

export function topmostLayer(): Layer | undefined {
  return stack[stack.length - 1];
}

/**
 * Whether `target` is in `element`, also when it is in a shadow root inside it: `contains` stops at the edge of a shadow
 * root, so the hosts are asked in turn.
 */
function holds(element: HTMLElement | null | undefined, target: Node | null): boolean {
  if (!element) return false;
  for (let node: Node | null | undefined = target; node; node = (node.getRootNode() as Partial<ShadowRoot>).host) {
    if (element.contains(node)) return true;
  }
  return false;
}

/** The popup whose panel contains the anchor of `layer`: the one it was opened from. */
function parentOf(layer: Layer): Layer | undefined {
  const anchor = layer.anchor();
  if (!anchor) return undefined;
  for (let index = stack.length - 1; index >= 0; index--) {
    const candidate = stack[index];
    if (candidate !== layer && holds(candidate.panel(), anchor)) return candidate;
  }
  return undefined;
}

/** Whether `target` belongs to the popup: its panel, its anchor, its owner, or any popup opened from it. */
export function isInsideLayer(layer: Layer, target: Node): boolean {
  if (holds(layer.panel(), target) || holds(layer.anchor(), target) || holds(layer.owner?.(), target)) return true;
  return stack.some((other) => other !== layer && parentOf(other) === layer && isInsideLayer(other, target));
}

/** Whether `target` is in `panel` or in a popup opened from it (a Select in a card, a submenu), wherever that one is on the page. */
export function isInsidePanel(panel: HTMLElement | null, target: Node): boolean {
  if (holds(panel, target)) return true;
  return stack.some((layer) => holds(panel, layer.anchor()) && isInsideLayer(layer, target));
}

/** How far a finger may move and still be a tap, in CSS pixels. */
const TAP_SLOP = 10;

/** A finger that went down outside some popups and may still turn out to be a tap. */
interface Touch {
  id: number;
  x: number;
  y: number;
  /** The popups it was outside of when it went down, the topmost first. */
  layers: Layer[];
}

let touch: Touch | null = null;

function outsideLayers(target: Node): Layer[] {
  return [...stack].reverse().filter((layer) => layer.outsidePress() && !isInsideLayer(layer, target));
}

function endTouch(): void {
  touch = null;
  document.removeEventListener('pointermove', onTouchMove, true);
  document.removeEventListener('pointerup', onTouchUp, true);
  document.removeEventListener('pointercancel', endTouch, true);
}

/** A finger that moves is scrolling or dragging, not pressing. */
function onTouchMove(event: PointerEvent): void {
  const { id, x, y } = touch as Touch;
  if (event.pointerId === id && Math.hypot(event.clientX - x, event.clientY - y) > TAP_SLOP) endTouch();
}

function onTouchUp(event: PointerEvent): void {
  const { id, layers } = touch as Touch;
  if (event.pointerId !== id) return;
  endTouch();
  // A popup may have closed since the finger went down.
  for (const layer of layers) if (stack.includes(layer)) layer.dismiss('outsidePress');
}

function onPointerDown(event: PointerEvent): void {
  // A press on the document always has a node as its target. `event.target` is not it when the press was in a shadow root:
  // for a listener outside the root it is the host, which is outside of every popup in the root.
  const target = event.composedPath()[0] as Node;
  if (event.pointerType !== 'touch') {
    // Topmost first. A copy, because a dismissal may unregister a layer.
    for (const layer of [...stack].reverse()) {
      if (layer.outsidePress() && !isInsideLayer(layer, target)) layer.dismiss('outsidePress');
    }
    return;
  }
  // A second finger: a pinch, or a scroll with two fingers.
  if (touch) {
    endTouch();
    return;
  }
  const layers = outsideLayers(target);
  if (layers.length === 0) return;
  touch = { id: event.pointerId, x: event.clientX, y: event.clientY, layers };
  document.addEventListener('pointermove', onTouchMove, { capture: true, passive: true });
  document.addEventListener('pointerup', onTouchUp, true);
  // The browser takes the touch for scrolling the page: it cancels the pointer.
  document.addEventListener('pointercancel', endTouch, true);
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
  const top = topmostLayer();
  if (!top || !top.escape()) return;
  // An Escape pressed before the popup existed is not for it: a handler of that Escape opened it (a Popconfirm asking
  // whether to drop the changes of a field), and the same event goes on to this listener. As the overlay stack
  // (specs/overlay.md, O4); an engine that counts `timeStamp` from 1970 skips nothing.
  if (event.timeStamp <= (joined.get(top) as number)) return;
  // The key did its job: stop it from also clearing a search field or closing something below.
  event.preventDefault();
  top.dismiss('escape');
}

function listen(): void {
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('keydown', onKeyDown);
}

function unlisten(): void {
  if (touch) endTouch();
  document.removeEventListener('pointerdown', onPointerDown, true);
  document.removeEventListener('keydown', onKeyDown);
}

/** Adds a popup to the stack as the topmost one. Returns the function that removes it. */
export function registerLayer(layer: Layer): () => void {
  stack.push(layer);
  joined.set(layer, performance.now());
  if (stack.length === 1) listen();
  return () => {
    const index = stack.indexOf(layer);
    if (index === -1) return;
    stack.splice(index, 1);
    if (stack.length === 0) unlisten();
  };
}
