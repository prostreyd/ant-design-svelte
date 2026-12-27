/**
 * What the user did to a native control before the page was hydrated (specs/input.md, "Typed before hydration").
 *
 * The HTML of a server is on the screen before its scripts run, and a user can type into it. Hydration writes the state of the
 * component to the control and the typed text would be lost. So the server marks the element around the control, the component finds
 * the control by that mark while it initializes, before anything is written to it, keeps showing what is there, and once it is
 * mounted sends the event the user's edit had no listener for: the edit then goes the way of every other edit.
 */

/** The id of the element around the control: in the HTML of a server only, hydration takes it off. */
export function earlyMark(uid: string): string | undefined {
  return typeof document === 'undefined' ? `${uid}-early` : undefined;
}

/** The attribute that marks the control itself, where the component does not draw the element around it. */
export const EARLY_ATTRIBUTE = 'data-ads-early';

/** The control that the server rendered for this component; nothing on a server and in a component that is not being hydrated. */
function serverControl<T extends Element>(uid: string): T | undefined {
  if (typeof document === 'undefined') return undefined;
  const own = document.querySelector<T>(`[${EARLY_ATTRIBUTE}="${uid}-early"]`);
  if (own) {
    // Hydration leaves an attribute it does not know of.
    own.removeAttribute(EARLY_ATTRIBUTE);
    return own;
  }
  const around = document.getElementById(`${uid}-early`);
  // A direct child: a prefix of the consumer may hold a control of its own.
  return ([...(around?.children ?? [])].find((child) => child.matches('input, textarea')) as T | undefined) ?? undefined;
}

/** The text the control had when nobody touched it. A color or a range has one without a `value` too, so the browser is asked. */
function untouchedText(control: HTMLInputElement | HTMLTextAreaElement): string {
  const form = document.createElement('form');
  const copy = control.cloneNode(true) as HTMLInputElement | HTMLTextAreaElement;
  form.append(copy);
  form.reset();
  return copy.value;
}

/** The text typed into the field before hydration, or `undefined`. Called while the component initializes. */
export function earlyText(uid: string): string | undefined {
  const control = serverControl<HTMLInputElement | HTMLTextAreaElement>(uid);
  // Hydration takes the text of the HTML out of a textarea, and the caret goes with it. A text that was written as the value stays.
  if (control?.type === 'textarea') control.setRangeText('', 0, 0, 'preserve');
  // The text of a file field cannot be written.
  if (!control || control.type === 'file' || control.value === control.defaultValue) return undefined;
  return control.value === untouchedText(control) ? undefined : control.value;
}

/** The checkedness the user gave to the box before hydration, or `undefined`. Called while the component initializes. */
export function earlyChecked(uid: string): boolean | undefined {
  const control = serverControl<HTMLInputElement>(uid);
  return !control || control.checked === control.defaultChecked ? undefined : control.checked;
}
