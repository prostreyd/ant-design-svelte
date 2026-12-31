// A press of the mouse that is under way. What changes the layout between the press and the release takes the target away
// from under the pointer, and the browser sends no click. The caller waits for the click or the release instead.

let target: Node | null = null;
let watchers = 0;
/** Waits for the click that may follow a release. */
let timer: ReturnType<typeof setTimeout> | undefined;
const waiting = new Set<() => void>();

function press(event: MouseEvent): void {
  if (event.button !== 0 || !(event.target instanceof Node)) return;
  // On a busy page a new press comes before the timer of the last release, which would end it.
  clearTimeout(timer);
  target = event.target;
}

/**
 * Before the handlers of the click, which may read what a check gives. A click or a key also ends a press whose release
 * was never heard.
 */
function end(): void {
  target = null;
  for (const run of [...waiting]) {
    waiting.delete(run);
    run();
  }
}

/** The click, if there is one, follows the release within the same task. */
function release(): void {
  if (!target) return;
  target = null;
  timer = setTimeout(end);
}

/** The release was not heard: it happened in another window or under a menu of the system. */
function move(event: MouseEvent): void {
  if ((event.buttons & 1) === 0) release();
}

/** Listens for presses anywhere on the page until the returned function is called. */
export function watchPress(): () => void {
  if (watchers++ === 0) {
    window.addEventListener('mousedown', press, true);
    window.addEventListener('mouseup', release, true);
    window.addEventListener('dragend', release, true);
    window.addEventListener('mousemove', move, true);
    window.addEventListener('click', end, true);
    window.addEventListener('keydown', end, true);
  }
  return () => {
    if (--watchers > 0) return;
    window.removeEventListener('mousedown', press, true);
    window.removeEventListener('mouseup', release, true);
    window.removeEventListener('dragend', release, true);
    window.removeEventListener('mousemove', move, true);
    window.removeEventListener('click', end, true);
    window.removeEventListener('keydown', end, true);
    release();
  };
}

/** What the mouse is pressed on now, or `null`. */
export const pressTarget = (): Node | null => target;

/** Runs at the click of the current press, or after its release when no click comes. Gives what takes it back. */
export function afterPress(run: () => void): () => void {
  waiting.add(run);
  return () => waiting.delete(run);
}
