// The demos of a component page in two columns that do not depend on each other (attached to `.demos` of every page).
//
// The column of a demo comes from its number: 1, 3, 5, ... on the left and 2, 4, 6, ... on the right, counted anew after a
// demo marked `wide`, which takes both columns. So no demo changes its column with the heights, the language or the width.
// Vertically a demo stands `GAP` below the demo before it in its own column, not below the taller one of a row: a short demo
// leaves no hole under it, and the code of a demo opened in one column does not move the other column. A wide demo starts
// below both columns. A narrow demo alone between two wide ones takes the whole row as well.
//
// A grid of 1 px rows would keep the demos in the flow, but Firefox stops a grid at 10 000 lines and long pages are taller. The
// demos are placed absolutely instead, and the list gets their height. The order in the document does not change: Tab, a
// screen reader and the contents go 1, 2, 3, ...
//
// Before the page is hydrated, and on a phone (one column), the CSS of `.demos` lays the list out alone.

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
  // reader scrolls, follows a link, or two seconds pass.
  const asked = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  let pinned = asked && list.contains(asked) ? asked : null;
  const INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'hashchange'] as const;
  const unpin = () => {
    pinned = null;
    for (const name of INPUT) window.removeEventListener(name, unpin);
  };
  if (pinned) for (const name of INPUT) window.addEventListener(name, unpin, { passive: true });
  const timer = setTimeout(unpin, 2000);
  const relayout = () => {
    layout();
    pinned?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  // A demo changes its height when its code opens, when the width changes and when its content changes. The list itself is not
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
  return () => {
    resizes.disconnect();
    mutations.disconnect();
    media.removeEventListener('change', layout);
    clearTimeout(timer);
    unpin();
    unpack();
  };
}
