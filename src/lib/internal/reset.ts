/**
 * The reset events that a `Form` carried out itself. It prevents the native reset, which would write empty texts over the
 * initial values, so for a field inside `defaultPrevented` alone no longer means that the application refused the reset.
 */
const carriedOut = new WeakSet<Event>();

/** Called by a `Form` that gives its fields their initial values in place of the browser. */
export function takeReset(event: Event): void {
  event.preventDefault();
  carriedOut.add(event);
}

/** Whether the form was not reset after all: the application prevented the event. Known once the event has run. */
export const isResetRefused = (event: Event): boolean => event.defaultPrevented && !carriedOut.has(event);
