import { afterEach, describe, expect, it, vi } from 'vitest';
import { firstElementIn, focusTargetOrSelf, linkAttributes, trackTrigger, type TriggerElements } from '../src/lib/internal/popup/trigger';

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

function wrapper(html: string): HTMLElement {
  const node = document.createElement('span');
  node.setAttribute('data-ads-trigger', '');
  node.innerHTML = html;
  document.body.append(node);
  return node;
}

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('firstElementIn', () => {
  it('the first element of the wrapper', () => {
    const node = wrapper('<button id="a">A</button><button>B</button>');
    expect(firstElementIn(node)?.id).toBe('a');
  });

  it('looks through the wrapper of another popup: both find the same button', () => {
    const node = wrapper('<span data-ads-trigger><span data-ads-trigger><button id="a">A</button></span></span>');
    expect(firstElementIn(node)?.id).toBe('a');
    expect(firstElementIn(node.querySelector('span')!)?.id).toBe('a');
  });

  it('a plain span around the child is the trigger itself (only wrappers are looked through)', () => {
    const node = wrapper('<span id="s"><button disabled>A</button></span>');
    expect(firstElementIn(node)?.id).toBe('s');
  });

  it('an svg is a trigger too, also inside the wrapper of another popup', () => {
    expect(firstElementIn(wrapper('<svg id="v"></svg>'))?.id).toBe('v');
    expect(firstElementIn(wrapper('<span data-ads-trigger><svg id="w"></svg></span>'))?.id).toBe('w');
  });

  it('nothing: null', () => {
    expect(firstElementIn(wrapper('text'))).toBeNull();
    expect(firstElementIn(wrapper('<span data-ads-trigger></span>'))).toBeNull();
  });
});

describe('focusTargetOrSelf', () => {
  it('the focusable element inside, else the element itself', () => {
    const node = wrapper('<label id="l"><input id="i" type="checkbox" /></label><span id="s">x</span>');
    expect(focusTargetOrSelf(node.querySelector('label')!).id).toBe('i');
    expect(focusTargetOrSelf(node.querySelector('#s')!).id).toBe('s');
  });
});

describe('trackTrigger', () => {
  it('reports the element and what takes focus in it, now and after a change', async () => {
    const node = wrapper('<label id="l"><input id="i" type="checkbox" /> Text</label>');
    const reads: TriggerElements[] = [];
    const stop = trackTrigger('Test', (trigger) => reads.push(trigger))(node) as () => void;
    expect(reads.at(-1)?.element?.id).toBe('l');
    expect(reads.at(-1)?.focusTarget?.id).toBe('i');

    node.innerHTML = '<a id="a">link</a>';
    await flush();
    expect(reads.at(-1)?.element?.id).toBe('a');
    expect(reads.at(-1)?.focusTarget).toBeNull();

    node.querySelector('a')!.setAttribute('href', '#');
    await flush();
    expect(reads.at(-1)?.focusTarget?.id).toBe('a');

    stop();
    const count = reads.length;
    node.innerHTML = '<button>B</button>';
    await flush();
    expect(reads.length).toBe(count);
  });

  it('a text-only child warns in development with the name of the component', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    trackTrigger('Popover', () => {})(wrapper('just text'));
    expect(warn).toHaveBeenCalledWith('Popover: the child must be one element; a text-only child cannot be a trigger.');
  });

  it('an empty wrapper does not warn', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    trackTrigger('Popover', () => {})(wrapper('  '));
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('linkAttributes', () => {
  it('set: added when missing, removed on cleanup', () => {
    const button = wrapper('<button>B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { set: [['aria-expanded', 'true'], ['id', 'x']] });
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.id).toBe('x');
    unlink();
    expect(button.hasAttribute('aria-expanded')).toBe(false);
    expect(button.hasAttribute('id')).toBe(false);
  });

  it('set: a value of the consumer is kept and not removed; an empty id counts as none', () => {
    const button = wrapper('<button aria-expanded="mine" id="">B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { set: [['aria-expanded', 'true'], ['id', 'x']] });
    expect(button.getAttribute('aria-expanded')).toBe('mine');
    expect(button.id).toBe('x');
    unlink();
    expect(button.getAttribute('aria-expanded')).toBe('mine');
  });

  it('set: a value changed by the consumer after linking is left on cleanup', () => {
    const button = wrapper('<button>B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { set: [['aria-haspopup', 'dialog']] });
    button.setAttribute('aria-haspopup', 'menu');
    unlink();
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
  });

  it('set: an attribute removed by a rewrite is put back', async () => {
    const button = wrapper('<button>B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { set: [['aria-expanded', 'false']] });
    button.removeAttribute('aria-expanded');
    await flush();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    unlink();
  });

  it('add: merged with the ids already there, taken away alone', () => {
    const button = wrapper('<button aria-describedby="own">B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { add: [['aria-describedby', 'tip']] });
    expect(button.getAttribute('aria-describedby')).toBe('own tip');
    unlink();
    expect(button.getAttribute('aria-describedby')).toBe('own');
  });

  it('add: the attribute goes away when only our id was in it', () => {
    const button = wrapper('<button>B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { add: [['aria-describedby', 'tip']] });
    expect(button.getAttribute('aria-describedby')).toBe('tip');
    unlink();
    expect(button.hasAttribute('aria-describedby')).toBe(false);
  });

  it('add: a rewrite of the list by the consumer is repaired', async () => {
    const button = wrapper('<button>B</button>').querySelector('button')!;
    const unlink = linkAttributes(button, { add: [['aria-describedby', 'tip']] });
    button.setAttribute('aria-describedby', 'other');
    await flush();
    expect(button.getAttribute('aria-describedby')).toBe('other tip');
    unlink();
    expect(button.getAttribute('aria-describedby')).toBe('other');
  });

  it('nothing to link: no error, nothing changes', () => {
    const button = wrapper('<button aria-expanded="x">B</button>').querySelector('button')!;
    linkAttributes(button, { set: [['aria-expanded', 'true']] })();
    linkAttributes(button, {})();
    expect(button.getAttribute('aria-expanded')).toBe('x');
  });
});
