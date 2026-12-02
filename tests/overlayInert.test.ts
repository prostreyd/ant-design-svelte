// What is put out of reach while a layer is open (specs/overlay.md, O2).
import { afterEach, describe, expect, it } from 'vitest';
import { KEEP_ATTRIBUTE, hideOutside } from '../src/lib/internal/overlay/inertOutside';

const proto = HTMLElement.prototype as unknown as { inert?: boolean };
const hadInert = 'inert' in proto;

/** The engine knows `inert` (what Chromium 102, Firefox 112 and Safari 15.5 and later do), or it does not (the floor). */
function engineWithInert(known: boolean): void {
  if (known) Object.defineProperty(proto, 'inert', { value: false, configurable: true, writable: true });
  else delete proto.inert;
}

afterEach(() => {
  if (hadInert) engineWithInert(true);
  else delete proto.inert;
  document.body.innerHTML = '';
});

/** `<body><app/><aside/><layer/></body>`: the layer is a child of the body, as a portal puts it. */
function page() {
  document.body.innerHTML = '<div id="app"></div><aside id="aside"></aside><div id="layer"><div id="box"></div></div>';
  const get = (id: string) => document.getElementById(id) as HTMLElement;
  return { app: get('app'), aside: get('aside'), layer: get('layer'), box: get('box') };
}

describe('hideOutside (O2)', () => {
  it('puts inert on the siblings of the layer, and not on the layer', () => {
    engineWithInert(true);
    const { app, aside, layer, box } = page();
    const release = hideOutside(layer);
    expect(app.hasAttribute('inert')).toBe(true);
    expect(aside.hasAttribute('inert')).toBe(true);
    expect(layer.hasAttribute('inert')).toBe(false);
    expect(box.hasAttribute('inert')).toBe(false);
    release();
    expect(app.hasAttribute('inert')).toBe(false);
    expect(aside.hasAttribute('inert')).toBe(false);
  });

  it('uses inert alone where the engine knows it', () => {
    engineWithInert(true);
    const { app, layer } = page();
    hideOutside(layer);
    expect(app.hasAttribute('aria-hidden')).toBe(false);
  });

  it('adds aria-hidden where the engine does not know inert, and takes it away again', () => {
    engineWithInert(false);
    const { app, layer } = page();
    const release = hideOutside(layer);
    expect(app.getAttribute('aria-hidden')).toBe('true');
    release();
    expect(app.hasAttribute('aria-hidden')).toBe(false);
    expect(app.hasAttribute('inert')).toBe(false);
  });

  it('gives back the aria-hidden an element had, whatever it was', () => {
    engineWithInert(false);
    const { app, aside, layer } = page();
    app.setAttribute('aria-hidden', 'false');
    aside.setAttribute('aria-hidden', 'true');
    const release = hideOutside(layer);
    expect(app.getAttribute('aria-hidden')).toBe('true');
    release();
    expect(app.getAttribute('aria-hidden')).toBe('false');
    expect(aside.getAttribute('aria-hidden')).toBe('true');
  });

  it('an element that was already inert is left inert when the layer closes', () => {
    engineWithInert(true);
    const { app, layer } = page();
    app.setAttribute('inert', '');
    const release = hideOutside(layer);
    expect(app.hasAttribute('inert')).toBe(true);
    release();
    expect(app.hasAttribute('inert')).toBe(true);
  });

  it('reaches the siblings of every ancestor, up to the body, and not the ancestors', () => {
    engineWithInert(true);
    document.body.innerHTML =
      '<div id="a"><div id="b"><div id="layer"></div><p id="near"></p></div><p id="mid"></p></div><p id="far"></p>';
    const get = (id: string) => document.getElementById(id) as HTMLElement;
    hideOutside(get('layer'));
    for (const id of ['near', 'mid', 'far']) expect(get(id).hasAttribute('inert')).toBe(true);
    for (const id of ['a', 'b', 'layer']) expect(get(id).hasAttribute('inert')).toBe(false);
  });

  it('does not touch what is not shown on a page, or what asks to be kept', () => {
    engineWithInert(true);
    document.body.innerHTML =
      '<script id="s"></script><style id="st"></style><div id="keep"></div><div id="layer"></div><div id="x"></div>';
    const get = (id: string) => document.getElementById(id) as HTMLElement;
    get('keep').setAttribute(KEEP_ATTRIBUTE, '');
    hideOutside(get('layer'));
    expect(get('s').hasAttribute('inert')).toBe(false);
    expect(get('st').hasAttribute('inert')).toBe(false);
    expect(get('keep').hasAttribute('inert')).toBe(false);
    expect(get('x').hasAttribute('inert')).toBe(true);
  });

  it('does not touch what is added to the page after it was called', () => {
    engineWithInert(true);
    const { layer } = page();
    hideOutside(layer);
    const popup = document.createElement('div');
    document.body.append(popup);
    expect(popup.hasAttribute('inert')).toBe(false);
  });

  it('is counted per element: closing two layers in either order frees an element only when the last lets go', () => {
    engineWithInert(true);
    const { app, layer } = page();
    const other = document.createElement('div');
    document.body.append(other);
    const first = hideOutside(layer);
    const second = hideOutside(other);
    // The second layer hides the first one, and the page again.
    expect(layer.hasAttribute('inert')).toBe(true);
    first();
    expect(app.hasAttribute('inert')).toBe(true);
    expect(layer.hasAttribute('inert')).toBe(true);
    second();
    expect(app.hasAttribute('inert')).toBe(false);
    expect(layer.hasAttribute('inert')).toBe(false);

    const third = hideOutside(layer);
    const fourth = hideOutside(other);
    fourth();
    expect(app.hasAttribute('inert')).toBe(true);
    expect(layer.hasAttribute('inert')).toBe(false);
    third();
    expect(app.hasAttribute('inert')).toBe(false);
  });

  it('letting go twice lets go of one hold', () => {
    engineWithInert(true);
    const { app, layer } = page();
    const other = document.createElement('div');
    document.body.append(other);
    const first = hideOutside(layer);
    hideOutside(other);
    first();
    first();
    expect(app.hasAttribute('inert')).toBe(true);
  });

  it('a layer that is not in the page hides nothing and does not fail', () => {
    engineWithInert(true);
    const { app } = page();
    const release = hideOutside(document.createElement('div'));
    expect(app.hasAttribute('inert')).toBe(false);
    expect(() => release()).not.toThrow();
  });
});

describe('a layer that stands in the page when another one opens, and opens from inside it (O2)', () => {
  /** `<body><app/><parent/><child/></body>`: the child was made earlier and is kept hidden, as a layer is after its last use. */
  function layers() {
    document.body.innerHTML = '<div id="app"></div><div id="parent"></div><div id="child" hidden></div>';
    const get = (id: string) => document.getElementById(id) as HTMLElement;
    return { app: get('app'), parent: get('parent'), child: get('child') };
  }

  it('the parent puts the idle child out of reach, and the child is reachable while it is open', () => {
    engineWithInert(true);
    const { app, parent, child } = layers();
    const closeParent = hideOutside(parent);
    expect(child.hasAttribute('inert')).toBe(true);
    const closeChild = hideOutside(child);
    expect(child.hasAttribute('inert')).toBe(false);
    // The page and the parent are behind the child.
    expect(app.hasAttribute('inert')).toBe(true);
    expect(parent.hasAttribute('inert')).toBe(true);
    closeChild();
    // The child is idle again, behind the parent that is still open.
    expect(child.hasAttribute('inert')).toBe(true);
    expect(parent.hasAttribute('inert')).toBe(false);
    closeParent();
    expect(child.hasAttribute('inert')).toBe(false);
    expect(app.hasAttribute('inert')).toBe(false);
  });

  it('a layer opened over the child puts it out of reach again, and gives it back when it closes', () => {
    engineWithInert(true);
    const { child } = layers();
    const top = document.createElement('div');
    document.body.append(top);
    const closeParent = hideOutside(document.getElementById('parent') as HTMLElement);
    const closeChild = hideOutside(child);
    const closeTop = hideOutside(top);
    expect(child.hasAttribute('inert')).toBe(true);
    closeTop();
    expect(child.hasAttribute('inert')).toBe(false);
    closeChild();
    closeParent();
  });

  it('closing the parent first leaves the child open and reachable; closing it frees everything', () => {
    engineWithInert(true);
    const { app, parent, child } = layers();
    const closeParent = hideOutside(parent);
    const closeChild = hideOutside(child);
    closeParent();
    expect(child.hasAttribute('inert')).toBe(false);
    expect(parent.hasAttribute('inert')).toBe(true);
    expect(app.hasAttribute('inert')).toBe(true);
    closeChild();
    expect(child.hasAttribute('inert')).toBe(false);
    expect(parent.hasAttribute('inert')).toBe(false);
    expect(app.hasAttribute('inert')).toBe(false);
  });

  it('opening the child again and again keeps it right each time', () => {
    engineWithInert(true);
    const { child } = layers();
    const closeParent = hideOutside(document.getElementById('parent') as HTMLElement);
    for (let round = 0; round < 3; round++) {
      const closeChild = hideOutside(child);
      expect(child.hasAttribute('inert'), `round ${round}`).toBe(false);
      closeChild();
      expect(child.hasAttribute('inert'), `round ${round} closed`).toBe(true);
    }
    closeParent();
    expect(child.hasAttribute('inert')).toBe(false);
  });

  it('an ancestor of the child (a container it was put in) is given back too', () => {
    engineWithInert(true);
    document.body.innerHTML = '<div id="parent"></div><section id="host"><div id="child"></div><p id="beside"></p></section>';
    const get = (id: string) => document.getElementById(id) as HTMLElement;
    const closeParent = hideOutside(get('parent'));
    expect(get('host').hasAttribute('inert')).toBe(true);
    const closeChild = hideOutside(get('child'));
    expect(get('host').hasAttribute('inert')).toBe(false);
    expect(get('beside').hasAttribute('inert')).toBe(true);
    closeChild();
    expect(get('host').hasAttribute('inert')).toBe(true);
    expect(get('beside').hasAttribute('inert')).toBe(false);
    closeParent();
    expect(get('host').hasAttribute('inert')).toBe(false);
  });

  it('where the engine does not know inert, the child gets its aria-hidden back to what it had, and hidden again after', () => {
    engineWithInert(false);
    const { child } = layers();
    child.setAttribute('aria-hidden', 'false');
    const closeParent = hideOutside(document.getElementById('parent') as HTMLElement);
    expect(child.getAttribute('aria-hidden')).toBe('true');
    const closeChild = hideOutside(child);
    expect(child.getAttribute('aria-hidden')).toBe('false');
    closeChild();
    expect(child.getAttribute('aria-hidden')).toBe('true');
    closeParent();
    expect(child.getAttribute('aria-hidden')).toBe('false');
  });

  it('an element the page itself made inert stays inert, also for the layer that is given it back', () => {
    engineWithInert(true);
    const { child } = layers();
    child.setAttribute('inert', '');
    const closeParent = hideOutside(document.getElementById('parent') as HTMLElement);
    const closeChild = hideOutside(child);
    expect(child.hasAttribute('inert')).toBe(true);
    closeChild();
    closeParent();
    expect(child.hasAttribute('inert')).toBe(true);
  });

  it('a layer that nothing holds has nothing to be given back: opening it touches no hold of its own', () => {
    engineWithInert(true);
    const { app, child } = layers();
    const closeChild = hideOutside(child);
    expect(child.hasAttribute('inert')).toBe(false);
    expect(app.hasAttribute('inert')).toBe(true);
    closeChild();
    expect(app.hasAttribute('inert')).toBe(false);
  });
});
