// The nodes of a tree (specs/tree.md), with no Svelte in it: where each one stands, which are in sight, which keys lead to
// which. `Tree` uses it now and `TreeSelect` will.

export type TreeKey = string | number;

/** What the tree needs to know about a node, wherever it comes from (data or markup). */
export interface TreeSource {
  key: TreeKey;
  children?: readonly TreeSource[];
  disabled?: boolean;
  disableCheckbox?: boolean;
  checkable?: boolean;
}

export interface TreeEntity<S extends TreeSource = TreeSource> {
  key: TreeKey;
  source: S;
  parent: TreeEntity<S> | undefined;
  children: TreeEntity<S>[];
  /** 0 for a root. */
  level: number;
  /** The place among the siblings, and how many they are. */
  index: number;
  siblings: number;
  /** The way from the top as indexes, `0-1-0`: the `pos` of Ant Design. */
  pos: string;
}

export interface TreeModel<S extends TreeSource = TreeSource> {
  roots: TreeEntity<S>[];
  /** Every node, each before its children. */
  all: TreeEntity<S>[];
  byKey: Map<TreeKey, TreeEntity<S>>;
  /** The keys that more than one node has; only the first of them can be reached by its key. */
  repeated: TreeKey[];
}

export function buildModel<S extends TreeSource>(sources: readonly S[]): TreeModel<S> {
  const all: TreeEntity<S>[] = [];
  const byKey = new Map<TreeKey, TreeEntity<S>>();
  const repeated: TreeKey[] = [];

  const add = (list: readonly S[], parent: TreeEntity<S> | undefined): TreeEntity<S>[] =>
    list.map((source, index) => {
      const entity: TreeEntity<S> = {
        key: source.key,
        source,
        parent,
        children: [],
        level: parent ? parent.level + 1 : 0,
        index,
        siblings: list.length,
        pos: `${parent ? parent.pos : '0'}-${index}`
      };
      all.push(entity);
      if (byKey.has(source.key)) repeated.push(source.key);
      else byKey.set(source.key, entity);
      if (source.children) entity.children = add(source.children as readonly S[], entity);
      return entity;
    });

  const roots = add(sources, undefined);
  return { roots, all, byKey, repeated };
}

/** The nodes in sight: the roots and the children of the open ones, in the order of the page. */
export function visibleNodes<S extends TreeSource>(
  roots: readonly TreeEntity<S>[],
  open: ReadonlySet<TreeKey>
): TreeEntity<S>[] {
  const rows: TreeEntity<S>[] = [];
  const add = (list: readonly TreeEntity<S>[]) => {
    for (const entity of list) {
      rows.push(entity);
      if (open.has(entity.key)) add(entity.children);
    }
  };
  add(roots);
  return rows;
}

/** The keys and the keys of all their parents, each once. A key that is not in the tree stays as it is. */
export function withParents<S extends TreeSource>(model: TreeModel<S>, keys: readonly TreeKey[]): TreeKey[] {
  const result = new Set<TreeKey>(keys);
  for (const key of keys) {
    for (let parent = model.byKey.get(key)?.parent; parent; parent = parent.parent) result.add(parent.key);
  }
  return [...result];
}

/** The nodes from a root down to the node of `key`; empty when there is none. */
export function pathTo<S extends TreeSource>(model: TreeModel<S>, key: TreeKey): TreeEntity<S>[] {
  const path: TreeEntity<S>[] = [];
  for (let entity = model.byKey.get(key); entity; entity = entity.parent) path.unshift(entity);
  return path;
}

/** Whether `entity` is `ancestor` or stands under it. */
export function isWithin(entity: TreeEntity, ancestor: TreeEntity): boolean {
  for (let node: TreeEntity | undefined = entity; node; node = node.parent) {
    if (node === ancestor) return true;
  }
  return false;
}

/** Whether two lists hold the same keys in the same order. */
export function sameKeys(a: readonly TreeKey[], b: readonly TreeKey[]): boolean {
  return a.length === b.length && a.every((key, index) => key === b[index]);
}
