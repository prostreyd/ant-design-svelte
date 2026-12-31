// The demos of a component page in two columns that do not depend on each other (attached to `.demos` of every page).
//
// The column of a demo comes from its number: 1, 3, 5, ... on the left and 2, 4, 6, ... on the right, counted anew after a
// demo marked `wide`, which takes both columns. So no demo changes its column with the heights, the language or the width.
// Vertically a demo stands `GAP` below the demo before it in its own column, not below the taller one of a row: a short demo
// leaves no hole under it. The open code lies over the demos and takes no part in the layout. A wide demo starts
// below both columns. A narrow demo alone between two wide ones takes the whole row as well.
//
// A grid of 1 px rows would keep the demos in the flow, but Firefox stops a grid at 10 000 lines and long pages are taller. The
// demos are placed absolutely instead, and the list gets their height. The order in the document does not change: Tab, a
// screen reader and the contents go 1, 2, 3, ...
//
// Before the page is hydrated, and on a phone (one column), the CSS of `.demos` lays the list out alone.

import { firstBatchSize } from './article-loading';
import { flushSync } from 'svelte';

/** The space between two demos, in both directions; the same as the gap of `.demos` in site.css. */
export const GAP = 16;
/** Up to this width the list is one column (the media query of `.demos` in site.css). */
const ONE_COLUMN = '(max-width: 640px)';

/** Where a demo goes: its column (`left` or `right`, or `wide` for both) and its top edge in the list. */
export interface Slot {
  column: 'left' | 'right' | 'wide';
  top: number;
}

/** The places of demos with the given heights, and the height of the list. Pure, for the unit test. */
export function placeDemos(demos: { height: number; wide: boolean }[]): { slots: Slot[]; height: number } {
  let left = 0; // where the next demo of a column starts
  let right = 0;
  let next: 'left' | 'right' = 'left';
  // A narrow demo with no partner between two wide ones (or a wide one and an end of the list) would leave half of a row empty:
  // it takes the whole row too.
  const alone = (i: number) =>
    !demos[i].wide && demos.length > 1 && (i === 0 || demos[i - 1].wide) && (i === demos.length - 1 || demos[i + 1].wide);
  const slots = demos.map(({ height, wide }, i): Slot => {
    if (wide || alone(i)) {
      const top = Math.max(left, right);
      left = right = top + height + GAP;
      next = 'left';
      return { column: 'wide', top };
    }
    const column = next;
    next = column === 'left' ? 'right' : 'left';
    const top = column === 'left' ? left : right;
    if (column === 'left') left = top + height + GAP;
    else right = top + height + GAP;
    return { column, top };
  });
  return { slots, height: Math.max(0, Math.max(left, right) - GAP) };
}

const STYLES = ['position', 'top', 'left', 'width'] as const;

const previews = new WeakMap<Element, () => void>();

/** Collect previews for one layout pass, without measuring between component mounts. */
export function queuePreview(pre: Element, render: () => void) {
  previews.set(pre, render);
  return () => previews.delete(pre);
}

/** Mount the first screen before paint, then fill the rest in document order in small batches. */
function stagePreviews(list: HTMLElement, layout: () => void) {
  const ahead = 320;
  let frame = 0;
  const pending: { pre: HTMLElement; render: () => void }[] = [];
  function stop() {
    cancelAnimationFrame(frame);
    window.removeEventListener('keydown', finish, true);
    window.removeEventListener('click', finish, true);
  }
  function finish(event: KeyboardEvent | MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (event.type === 'click' && !link) return;
    stop();
    // The browser resolves a fragment before ResizeObserver runs. Commit both the previews
    // and their new positions before the default action scrolls to the target.
    flushSync(() => {
      for (const { render } of pending.splice(0)) render();
    });
    layout();
  }
  function batch() {
    // Keep up with scrolling without forcing the whole page to mount on the first wheel event.
    let count = 2;
    while (count < pending.length && pending[count].pre.getBoundingClientRect().top < innerHeight + ahead) count++;
    for (const { render } of pending.splice(0, count)) render();
    if (pending.length) frame = requestAnimationFrame(batch);
    else stop();
  }

  // Wait for child attachments and column placement. Filling empty previews can only push
  // later ones down, so the first pass also covers everything visible after they mount.
  queueMicrotask(() => {
    if (!list.isConnected) return;
    for (const pre of list.querySelectorAll<HTMLElement>(':scope > .demo > .demo-stage > .demo-pre')) {
      const render = previews.get(pre);
      if (!render) continue;
      if (pre.closest(`.demo:nth-child(-n+${firstBatchSize})`) || pre.getBoundingClientRect().top + scrollY < innerHeight + ahead) render();
      else pending.push({ pre, render });
    }
    if (!pending.length) return;
    // Keyboard navigation, find-in-page and jumps from the contents need the complete document.
    window.addEventListener('keydown', finish, true);
    window.addEventListener('click', finish, true);
    frame = requestAnimationFrame(() => { frame = requestAnimationFrame(batch); });
  });

  return stop;
}

/** Svelte attachment for `.demos`. */
export function demoColumns(list: HTMLElement): () => void {
  const media = window.matchMedia(ONE_COLUMN);
  const demos = () => [...list.children].filter((child): child is HTMLElement => child instanceof HTMLElement);

  function unpack() {
    list.classList.remove('packed');
    list.style.removeProperty('height');
    for (const demo of demos()) {
      for (const name of STYLES) demo.style.removeProperty(name);
      delete demo.dataset.column;
    }
  }

  function layout() {
    if (media.matches) return unpack();
    const items = demos();
    list.classList.add('packed');
    const { slots, height } = placeDemos(
      items.map((demo) => ({ height: demo.getBoundingClientRect().height, wide: demo.classList.contains('wide') }))
    );
    items.forEach((demo, i) => {
      const { column, top } = slots[i];
      // The open code of a narrow demo takes the width of the whole list; site.css needs the column to know which way it grows.
      demo.dataset.column = column;
      demo.style.position = 'absolute';
      demo.style.top = `${top}px`;
      demo.style.left = column === 'right' ? `calc(50% + ${GAP / 2}px)` : '0';
      demo.style.width = column === 'wide' ? '100%' : `calc(50% - ${GAP / 2}px)`;
    });
    list.style.height = `${height}px`;
  }

  // The browser brought the demo of the address into view by the layout before hydration, and the demos above it still change
  // their heights while they mount. Scroll anchoring skips absolutely placed blocks, so the demo is kept in view here until the
  // reader scrolls, follows a link, or the previews have settled.
  let pinned: HTMLElement | null = null;
  let timer: ReturnType<typeof setTimeout>;
  const INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'hashchange'] as const;
  const unpin = (event?: Event) => {
    if (event?.type === 'hashchange' && location.hash === `#${pinned?.id}`) return;
    pinned = null;
    clearTimeout(timer);
    for (const name of INPUT) window.removeEventListener(name, unpin);
  };
  // Some previews measure their contents again after mounting. Keep an early click in
  // the contents aligned through those resizes, just like a visit with a fragment.
  function releaseWhenReady() {
    // Router-only visits have no prerendered markup to reserve the preview height.
    if (list.querySelector('.demo-pre[aria-busy="true"]:empty')) timer = setTimeout(releaseWhenReady, 2000);
    else unpin();
  }
  function pin(hash: string) {
    const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (!target || !list.contains(target)) return;
    pinned = target;
    for (const name of INPUT) window.addEventListener(name, unpin, { passive: true });
    clearTimeout(timer);
    timer = setTimeout(releaseWhenReady, 2000);
  }
  // A router mount can still be filling empty blocks after stagePreviews
  // finishes. Keep a contents link aligned through the later imports too.
  function followLink(event: MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (link && list.querySelector('.demo-pre[aria-busy="true"]:empty')) pin(link.hash);
  }
  window.addEventListener('click', followLink, true);
  pin(location.hash);
  const relayout = () => {
    layout();
    pinned?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  // A demo changes its height when the width changes and when its content changes. The list itself is not
  // watched: `layout` sets its height, and a change made inside the callback would end the loop with an error; a new width of
  // the list reaches the demos anyway, their places are in per cent.
  const resizes = new ResizeObserver(() => relayout());
  const watch = () => {
    resizes.disconnect();
    for (const demo of demos()) resizes.observe(demo);
  };
  const mutations = new MutationObserver(() => {
    watch();
    relayout();
  });
  mutations.observe(list, { childList: true });
  media.addEventListener('change', layout);
  watch();
  relayout();
  const stopPreviews = stagePreviews(list, layout);
  return () => {
    window.removeEventListener('click', followLink, true);
    stopPreviews();
    resizes.disconnect();
    mutations.disconnect();
    media.removeEventListener('change', layout);
    unpin();
    unpack();
  };
}
