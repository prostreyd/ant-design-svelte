// Checks that go down to the children and up to the parents (specs/tree.md, C1 to C6).
import type { TreeEntity, TreeKey, TreeModel, TreeSource } from './model.js';

export interface CheckState {
  checked: Set<TreeKey>;
  half: Set<TreeKey>;
}

/** A disabled node, or one without a box of its own, keeps its state and passes nothing on (C1). */
export function takesPart(entity: TreeEntity): boolean {
  const { disabled, disableCheckbox, checkable } = entity.source;
  return !disabled && !disableCheckbox && checkable !== false;
}

/**
 * What the given keys mean for the whole tree: a checked node checks the nodes under it (C4), and a parent is checked when
 * all of its children that take part are, partly checked when some are (C2).
 */
export function completeChecked(model: TreeModel, keys: Iterable<TreeKey>): CheckState {
  const checked = new Set(keys);
  // Each node stands before its children, so one pass goes all the way down.
  for (const entity of model.all) {
    const { parent } = entity;
    if (parent && checked.has(parent.key) && takesPart(parent) && takesPart(entity)) checked.add(entity.key);
  }
  const half = new Set<TreeKey>();
  // And backwards each node stands after its children.
  for (let index = model.all.length - 1; index >= 0; index--) {
    const entity = model.all[index];
    if (!takesPart(entity)) continue;
    const children = entity.children.filter(takesPart);
    if (children.length === 0) continue;
    if (children.every((child) => checked.has(child.key))) {
      checked.add(entity.key);
      continue;
    }
    checked.delete(entity.key);
    if (children.some((child) => checked.has(child.key) || half.has(child.key))) half.add(entity.key);
  }
  return { checked, half };
}

/**
 * The keys to complete after the user checks or unchecks `entity`, from the completed ones: the node and those under it
 * change; when it is unchecked its parents are too, so that they do not check it again.
 */
export function toggleChecked(checked: ReadonlySet<TreeKey>, entity: TreeEntity, on: boolean): Set<TreeKey> {
  return toggleEach(checked, [entity], () => on);
}

/** The same for several nodes, each to its own side, in one pass over the keys. */
export function toggleEach(
  checked: ReadonlySet<TreeKey>,
  entities: Iterable<TreeEntity>,
  on: (key: TreeKey) => boolean
): Set<TreeKey> {
  const next = new Set(checked);
  const set = (node: TreeEntity, side: boolean) => {
    if (side) next.add(node.key);
    else next.delete(node.key);
    for (const child of node.children) if (takesPart(child)) set(child, side);
  };
  for (const entity of entities) {
    const side = on(entity.key);
    set(entity, side);
    if (side) continue;
    for (let parent = entity.parent; parent && takesPart(parent); parent = parent.parent) next.delete(parent.key);
  }
  return next;
}

/**
 * The keys in the order of the tree (C6), and after them the given ones that have no node yet, in the order they came (C5):
 * a tree loaded on demand keeps its saved checks.
 */
export function orderedKeys<S extends TreeSource>(
  model: TreeModel<S>,
  keys: ReadonlySet<TreeKey>,
  given: readonly TreeKey[]
): TreeKey[] {
  const known = model.all.filter((entity) => keys.has(entity.key) && model.byKey.get(entity.key) === entity);
  return [...known.map((entity) => entity.key), ...given.filter((key) => !model.byKey.has(key))];
}
