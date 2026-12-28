// What stays on the screen while the page scrolls (specs/popup.md, decision 16). The real scroll is in e2e/popup.spec.ts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { staysOnScreen } from '../src/lib/internal/popup/onScreen';

let rect = { top: 0, bottom: 0 };
let element: HTMLElement;
let panel: HTMLElement;

/** `outer` > `sticky` > the element; the window is 800px high. */
function build(sticky: string, outer = ''): void {
  document.body.innerHTML = `<div style="${outer}"><div id="sticky" style="${sticky}"><button>Menu</button></div></div><div id="panel"></div>`;
  element = document.querySelector('button')!;
  panel = document.querySelector('#panel')!;
}

beforeEach(() => {
  vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(() => rect as DOMRect);
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('staysOnScreen', () => {
  it.each([
    ['in the flow', 'top: 0', { top: 0, bottom: 40 }, false],
    ['fixed', 'position: fixed', { top: 300, bottom: 340 }, true],
    ['stuck to the top', 'position: sticky; top: 50px', { top: 50, bottom: 90 }, true],
    ['stuck between two pixels', 'position: sticky; top: 50px', { top: 50.4, bottom: 90.4 }, true],
    ['not at the top yet', 'position: sticky; top: 50px', { top: 51, bottom: 91 }, false],
    ['taken away by the end of its block', 'position: sticky; top: 50px', { top: 49, bottom: 89 }, false],
    ['stuck at a part of the height', 'position: sticky; top: 10%', { top: 80, bottom: 120 }, true],
    ['stuck to the bottom', 'position: sticky; bottom: 20px', { top: 740, bottom: 780 }, true],
    ['not at the bottom yet', 'position: sticky; bottom: 20px', { top: 745, bottom: 785 }, false],
    ['sticky to the side only', 'position: sticky; left: 0', { top: 0, bottom: 800 }, false]
  ])('%s', (_, style, at, expected) => {
    rect = at;
    build(style);
    expect(staysOnScreen(element, panel)).toBe(expected);
  });

  it('stuck in a box that scrolls: it moves with the page', () => {
    rect = { top: 0, bottom: 40 };
    build('position: sticky; top: 0', 'overflow-y: auto');
    expect(staysOnScreen(element, panel)).toBe(false);
    build('position: sticky; top: 0', 'overflow: auto; position: fixed');
    expect(staysOnScreen(element, panel)).toBe(true);
  });

  it('a panel inside the stuck element moves with it already', () => {
    rect = { top: 0, bottom: 40 };
    build('position: sticky; top: 0');
    document.querySelector('#sticky')!.append(panel);
    expect(staysOnScreen(element, panel)).toBe(false);
  });
});
