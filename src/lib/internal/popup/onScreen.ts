/**
 * Whether an element stays where it is on the screen while the page scrolls (specs/popup.md, decisions 13 and 16). Its panel
 * is then fixed too; any other panel is in the page, and the page moves both in the same frame.
 */

/** Whether a sticky box sticks to the window, and not to a box around it that scrolls. */
function sticksToWindow(element: Element): boolean {
  for (let box = element.parentElement; box && box !== document.body; box = box.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(box);
    if (/auto|scroll|hidden/.test(`${overflowX} ${overflowY}`)) return false;
  }
  return true;
}

/** The distance from the edge of the window that a computed `top` or `bottom` asks for; `NaN` for `auto`. */
const inset = (value: string, height: number) => (value.endsWith('%') ? (parseFloat(value) / 100) * height : parseFloat(value));

/**
 * Whether a sticky element is stuck to the top or the bottom of the window now. Before it gets there, and at the end of the
 * block it is in, it moves with the page and is not at that distance.
 */
function isStuck(element: Element, style: CSSStyleDeclaration): boolean {
  const height = document.documentElement.clientHeight;
  const { top, bottom } = element.getBoundingClientRect();
  const at = Math.abs(top - inset(style.top, height)) < 1 || Math.abs(height - bottom - inset(style.bottom, height)) < 1;
  return at && sticksToWindow(element);
}

/** `panel` inside the sticky element moves with it in any case, so that element does not count. */
export function staysOnScreen(element: Element, panel: Element): boolean {
  for (let node: Element | null = element; node; node = node.parentElement) {
    const style = getComputedStyle(node);
    if (style.position === 'fixed') return true;
    if (style.position === 'sticky' && !node.contains(panel) && isStuck(node, style)) return true;
  }
  return false;
}
