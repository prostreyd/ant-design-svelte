import { createRawSnippet, hydrate, mount, unmount, type Component } from 'svelte';
import { navigating } from '$app/state';
import { firstBatchSize } from './article-loading';
import { queuePreview } from './demo-columns';

// The production client can receive a loader from the article-example-source plugin.
export type Example = Component | { load: () => Promise<{ default: Component }> };

export type PreviewState = 'loading' | 'ready' | { retry: () => void; reload: boolean };

const server = import.meta.env.SSR ? await import('svelte/server') : undefined;

// Imports run in parallel. Limit the work of connecting the loaded components
// to two per frame, giving a link destination and visible previews first turn.
const pending = new WeakMap<Element, Map<Element, () => void>>();

function scheduleConnection(target: Element, connect: () => void) {
  const list = target.closest('.demos') ?? target;
  const queue = pending.get(list) ?? new Map<Element, () => void>();
  pending.set(list, queue);
  function batch() {
    const visible: Element[] = [];
    for (const preview of queue.keys()) {
      const rect = preview.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) visible.push(preview);
    }
    const linked = location.hash && document.getElementById(location.hash.slice(1))?.querySelector('.demo-pre');
    const order = new Set([...(linked && queue.has(linked) ? [linked] : []), ...visible, ...queue.keys()]);
    for (const preview of [...order].slice(0, 2)) {
      const run = queue.get(preview);
      queue.delete(preview);
      run?.();
    }
    if (queue.size) requestAnimationFrame(batch);
  }
  if (!queue.size) requestAnimationFrame(batch);
  queue.set(target, connect);
  return () => queue.delete(target);
}

/** Each example has its own hydration boundary so the rest of the document can stay interactive. */
export const preview = createRawSnippet<[
  Example, string, boolean, boolean, boolean, (state: PreviewState) => void
]>((example, id, column, surface, eager, update) => ({
  render() {
    const classes = 'demo-pre' + (column() ? ' col' : '') + (surface() ? ' surface' : '');
    const component = example();
    const body = server && typeof component === 'function' ? server.render(component, { idPrefix: id() }).body : '';
    return `<fieldset class="${classes}" disabled aria-labelledby="demo-${id()}">${body}</fieldset>`;
  },
  setup(target) {
    const component = example();
    let instance: object | undefined;
    let cancelConnection: (() => void) | undefined;
    const attach = target.hasChildNodes() ? hydrate : mount;
    const notify = update();
    let loading = false;
    let disposed = false;
    let failed = false;
    const empty = !target.hasChildNodes();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    function failure(reload: boolean) {
      clearTimeout(timeout);
      loading = false;
      target.removeAttribute('aria-busy');
      target.setAttribute('disabled', '');
      notify({ retry: reload ? () => location.reload() : activate, reload });
      failed = true;
    }
    function connect(demo: Component) {
      if (disposed || !target.isConnected) return;
      clearTimeout(timeout);
      target.removeAttribute('disabled');
      try {
        instance = attach(demo, { target, recover: false });
      } catch (error) {
        // A partially mounted preview cannot safely be retried in place.
        console.error('Could not connect example', error);
        failure(true);
        return;
      }
      target.removeAttribute('aria-busy');
      target.setAttribute('data-interactive', '');
      notify('ready');
    }
    function activate() {
      if (disposed || instance || loading || !target.isConnected) return;
      stop();
      if (typeof component === 'function') return connect(component);
      loading = true;
      if (empty) target.setAttribute('aria-busy', 'true');
      notify('loading');
      timeout = setTimeout(() => failure(true), 30000);
      void component.load().then(module => {
        if (disposed || !target.isConnected) return;
        cancelConnection = scheduleConnection(target, () => connect(module.default));
      }, () => {
        if (disposed) return;
        // Some browsers cache failed imports until a page reload.
        failure(failed);
      });
    }
    target.setAttribute('data-managed', '');
    if (empty) target.setAttribute('aria-busy', 'true');
    const stop = schedule(target, activate, component, eager());
    return () => {
      disposed = true;
      clearTimeout(timeout);
      cancelConnection?.();
      stop();
      if (instance) void unmount(instance);
    };
  }
}));

function schedule(target: Element, activate: () => void, component: Example, eager: boolean) {
  // The first three components are synchronous and attach in microtasks.
  // Start every remaining import in the next frame, even far below the fold.
  if (typeof component !== 'function') {
    const frame = requestAnimationFrame(activate);
    return () => cancelAnimationFrame(frame);
  }

  // Sidebar links need fresh markup. A fragment jump needs every preview immediately.
  if (!target.hasChildNodes()) {
    if ((navigating.type === 'link' || navigating.type === 'goto') && !navigating.to?.url.hash) {
      return queuePreview(target, activate);
    }
    queueMicrotask(activate);
    return () => {};
  }

  const section = target.closest('.demo');
  const jump = location.hash.startsWith('#example-');
  const destination = jump && section && location.hash === '#' + section.id;
  // A deep link takes priority over the ordinary first screen.
  const first = section?.matches(`:nth-child(-n+${firstBatchSize})`);
  if (destination || eager || first) {
    queueMicrotask(activate);
    return () => {};
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) activate();
  }, { rootMargin: '320px' });
  // A fast scroll can put the pointer over a trigger before IntersectionObserver runs.
  // Attach on pointerover so the first mouseenter reaches the popup.
  const events = ['pointerover', 'pointerdown', 'focusin', 'click', 'keydown'];
  function stop() {
    observer.disconnect();
    for (const event of events) target.removeEventListener(event, activate, true);
  }
  observer.observe(target);
  for (const event of events) target.addEventListener(event, activate, true);
  // Custom controls can attach their external labels only on mount. Give them
  // an accessible name before the reader scrolls to the example.
  const needsLabel = Array.from(target.querySelectorAll<HTMLLabelElement>('label[for]'))
    .some((label) => !label.control);
  if (needsLabel) queueMicrotask(activate);
  return stop;
}
