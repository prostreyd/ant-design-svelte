// Moving about a tree and moving its nodes (specs/tree.md, K1 to K12, D4, G2, G7): arithmetic on the rows in sight.
import { isWithin, type TreeEntity, type TreeSource } from './model.js';

/** Where a node lands, seen from the node it is dropped on: before it, into it, after it. */
export type DropRelative = -1 | 0 | 1;

/** The rows from one to the other, both included, whichever comes first (K11, D4). */
export function rowsBetween<T>(rows: readonly T[], from: T, to: T): T[] {
  const a = rows.indexOf(from);
  const b = rows.indexOf(to);
  // An end that is not in sight any more leaves only the other one.
  if (a < 0 || b < 0) return [to];
  return rows.slice(Math.min(a, b), Math.max(a, b) + 1);
}

/**
 * The row to go to for the characters typed (K9): the first after `from` whose text starts with them, going round to the
 * top. With more than one character the row at `from` may still match. `-1`: none does.
 */
export function typeaheadIndex(texts: readonly string[], from: number, typed: string): number {
  // The same character again and again walks through the rows that start with it.
  const repeated = typed.length > 1 && [...typed].every((character) => character === typed[0]);
  const wanted = (repeated ? typed[0] : typed).toLocaleLowerCase();
  const start = wanted.length > 1 ? from : from + 1;
  for (let step = 0; step < texts.length; step++) {
    const index = (start + step) % texts.length;
    if (texts[index].toLocaleLowerCase().startsWith(wanted)) return index;
  }
  return -1;
}

/**
 * The place the pointer means (G2): the upper quarter of a row is before it, the lower quarter after it, the middle into
 * it. After an open node with children would be shown above them, so there the lower part means into it.
 */
export function dropRelative(offset: number, height: number, openWithChildren: boolean): DropRelative {
  if (offset < height / 4) return -1;
  if (offset > (height * 3) / 4 && !openWithChildren) return 1;
  return 0;
}

/** Whether `target` may take `dragged` at all: not itself and not anything inside it (G3). */
export function canReceive(dragged: TreeEntity, target: TreeEntity): boolean {
  return !isWithin(target, dragged);
}

/**
 * Where a key moves a node (G7): up and down among its siblings, `in` into the sibling above, `out` after its parent.
 * `undefined`: there is nowhere to go that way.
 */
export function keyboardDrop<S extends TreeSource>(
  roots: readonly TreeEntity<S>[],
  dragged: TreeEntity<S>,
  way: 'up' | 'down' | 'in' | 'out'
): { target: TreeEntity<S>; relative: DropRelative } | undefined {
  const siblings = dragged.parent?.children ?? roots;
  const above = siblings[dragged.index - 1];
  const below = siblings[dragged.index + 1];
  if (way === 'up') return above && { target: above, relative: -1 };
  if (way === 'down') return below && { target: below, relative: 1 };
  if (way === 'in') return above && { target: above, relative: 0 };
  return dragged.parent && { target: dragged.parent, relative: 1 };
}
