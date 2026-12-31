import { createRawSnippet, hydrate, mount, unmount, type Component } from 'svelte';
import { navigating } from '$app/state';
import { queuePreview } from './demo-columns';

// The production client can receive a loader from the article-example-source plugin.
export type Example = Component | { load: () => Promise<{ default: Component }> };

const server = import.meta.env.SSR ? await import('svelte/server') : undefined;

/** Each example has its own hydration boundary so the rest of the document can stay interactive. */
export const preview = createRawSnippet<[Example, string, boolean, boolean, boolean]>((example, id, column, surface, eager) => ({
  render() {
    const classes = 'demo-pre' + (column() ? ' col' : '') + (surface() ? ' surface' : '');
    const component = example();
    const body = server && typeof component === 'function' ? server.render(component, { idPrefix: id() }).body : '';
    return `<div class="${classes}">${body}</div>`;
  },
  setup(target) {
    const component = example();
    let instance: object | undefined;
    const attach = target.hasChildNodes() ? hydrate : mount;
    let loading = false;
    let disposed = false;
    function connect(demo: Component) {
      if (disposed || !target.isConnected) return;
      stop();
      instance = attach(demo, { target });
      target.setAttribute('data-interactive', '');
      if (target.hasAttribute('data-pending-click')) {
        target.removeAttribute('data-pending-click');
        queueMicrotask(() => {
          if (!disposed) target.dispatchEvent(new Event('ads:interactive'));
        });
      }
    }
    function activate() {
      if (disposed || instance || loading || !target.isConnected) return;
      if (typeof component === 'function') return connect(component);
      loading = true;
      target.setAttribute('aria-busy', 'true');
      void component.load().then(module => connect(module.default), () => {
        // Keep the static preview and allow another attempt on focus or pointer input.
        loading = false;
      }).finally(() => target.removeAttribute('aria-busy'));
    }
    const stop = schedule(target, activate, eager());
    return () => {
      disposed = true;
      stop();
      if (instance) void unmount(instance);
    };
  }
}));

function schedule(target: Element, activate: () => void, eager: boolean) {
  // Sidebar links need fresh markup. A fragment jump needs every preview immediately.
  if (!target.hasChildNodes()) {
    if ((navigating.type === 'link' || navigating.type === 'goto') && !navigating.to?.url.hash) {
      return queuePreview(target, activate);
    }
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
  // An eager example draws more in the browser than on the server: it grows now, not under a reader who scrolls.
  if (eager || needsLabel || target.hasAttribute('data-pending-click')) queueMicrotask(activate);
  return stop;
}
