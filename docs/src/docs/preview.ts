import { createRawSnippet, hydrate, mount, unmount, type Component } from 'svelte';
import { navigating } from '$app/state';
import { queuePreview } from './demo-columns';

const server = import.meta.env.SSR ? await import('svelte/server') : undefined;

/** Each example has its own hydration boundary so the rest of the document can stay interactive. */
export const preview = createRawSnippet<[Component, string, boolean, boolean, boolean]>((example, id, column, surface, eager) => ({
  render() {
    const classes = 'demo-pre' + (column() ? ' col' : '') + (surface() ? ' surface' : '');
    const body = server ? server.render(example(), { idPrefix: id() }).body : '';
    return `<div class="${classes}">${body}</div>`;
  },
  setup(target) {
    const component = example();
    let instance: object | undefined;
    const attach = target.hasChildNodes() ? hydrate : mount;
    function activate() {
      if (instance || !target.isConnected) return;
      stop();
      instance = attach(component, { target });
      target.setAttribute('data-interactive', '');
    }
    const stop = schedule(target, activate, eager());
    return () => {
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
  if (eager || needsLabel) queueMicrotask(activate);
  return stop;
}
