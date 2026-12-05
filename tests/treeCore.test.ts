// The nodes of a tree (specs/tree.md): the model, the checks and the moves, with no Svelte in them.
import { describe, expect, it } from 'vitest';
import { completeChecked, orderedKeys, takesPart, toggleChecked } from '../src/lib/internal/tree-core/check';
import { buildModel, isWithin, pathTo, sameKeys, visibleNodes, withParents, type TreeSource } from '../src/lib/internal/tree-core/model';
import { canReceive, dropRelative, keyboardDrop, rowsBetween, typeaheadIndex } from '../src/lib/internal/tree-core/move';

/**
 *   a
 *   ├─ a1
 *   ├─ a2 (disabled)
 *   │  └─ a21
 *   └─ a3
 *      ├─ a31
 *      └─ a32 (disableCheckbox)
 *   b (checkable: false)
 *   └─ b1
 *   c
 */
const sources: TreeSource[] = [
  {
    key: 'a',
    children: [
      { key: 'a1' },
      { key: 'a2', disabled: true, children: [{ key: 'a21' }] },
      { key: 'a3', children: [{ key: 'a31' }, { key: 'a32', disableCheckbox: true }] }
    ]
  },
  { key: 'b', checkable: false, children: [{ key: 'b1' }] },
  { key: 'c' }
];

const model = buildModel(sources);
const node = (key: string) => model.byKey.get(key)!;
const sorted = (keys: Iterable<unknown>) => [...keys].map(String).sort();

describe('buildModel', () => {
  it('every node knows its parent, level, place among its siblings and the way to it', () => {
    expect(model.all.map((entity) => entity.key)).toEqual(['a', 'a1', 'a2', 'a21', 'a3', 'a31', 'a32', 'b', 'b1', 'c']);
    expect(model.roots.map((entity) => entity.key)).toEqual(['a', 'b', 'c']);
    expect(node('a31')).toMatchObject({ level: 2, index: 0, siblings: 2, pos: '0-0-2-0' });
    expect(node('a31').parent).toBe(node('a3'));
    expect(node('c')).toMatchObject({ level: 0, index: 2, siblings: 3, pos: '0-2', parent: undefined });
    expect(model.repeated).toEqual([]);
  });

  it('a key used twice is reported and leads to the first node', () => {
    const twice = buildModel([{ key: 1 }, { key: 1, children: [{ key: 2 }] }]);
    expect(twice.repeated).toEqual([1]);
    expect(twice.byKey.get(1)!.pos).toBe('0-0');
    expect(twice.all).toHaveLength(3);
  });
});

describe('what is in sight', () => {
  it('the roots and the children of the open nodes, in the order of the page', () => {
    const keys = (open: string[]) => visibleNodes(model.roots, new Set(open)).map((entity) => entity.key);
    expect(keys([])).toEqual(['a', 'b', 'c']);
    expect(keys(['a', 'a3'])).toEqual(['a', 'a1', 'a2', 'a3', 'a31', 'a32', 'b', 'c']);
    // An open node inside a closed one is not in sight.
    expect(keys(['a3'])).toEqual(['a', 'b', 'c']);
  });

  it('withParents adds the way to each key, once, and keeps a key that is not in the tree', () => {
    expect(withParents(model, ['a31', 'a32', 'gone'])).toEqual(['a31', 'a32', 'gone', 'a3', 'a']);
  });

  it('pathTo leads from a root to the node; nothing for a key that is not there', () => {
    expect(pathTo(model, 'a31').map((entity) => entity.key)).toEqual(['a', 'a3', 'a31']);
    expect(pathTo(model, 'gone')).toEqual([]);
  });

  it('isWithin and sameKeys', () => {
    expect(isWithin(node('a31'), node('a'))).toBe(true);
    expect(isWithin(node('a'), node('a'))).toBe(true);
    expect(isWithin(node('a'), node('a31'))).toBe(false);
    expect(sameKeys(['a', 'b'], ['a', 'b'])).toBe(true);
    expect(sameKeys(['a', 'b'], ['b', 'a'])).toBe(false);
    expect(sameKeys(['a'], ['a', 'b'])).toBe(false);
  });
});

describe('checks', () => {
  it('a disabled node, one with disableCheckbox and one without a box take no part', () => {
    expect(['a', 'a2', 'a32', 'b'].map((key) => takesPart(node(key)))).toEqual([true, false, false, false]);
  });

  it('C1, C4: a checked node checks those under it, not past a node that takes no part', () => {
    const state = completeChecked(model, ['a']);
    expect(sorted(state.checked)).toEqual(['a', 'a1', 'a3', 'a31']);
    expect(sorted(state.half)).toEqual([]);
  });

  it('C2: a parent is checked when all of its children that take part are, partly when some are', () => {
    expect(sorted(completeChecked(model, ['a1']).half)).toEqual(['a']);
    const all = completeChecked(model, ['a1', 'a31']);
    expect(sorted(all.checked)).toEqual(['a', 'a1', 'a3', 'a31']);
    const deep = completeChecked(model, ['a31']);
    expect(sorted(deep.checked)).toEqual(['a3', 'a31']);
    expect(sorted(deep.half)).toEqual(['a']);
  });

  it('C1: nothing is passed down from or up into a node that takes no part', () => {
    expect(sorted(completeChecked(model, ['a2']).checked)).toEqual(['a2']);
    expect(sorted(completeChecked(model, ['a21']).checked)).toEqual(['a21']);
    expect(sorted(completeChecked(model, ['b']).checked)).toEqual(['b']);
    expect(sorted(completeChecked(model, ['b1']).checked)).toEqual(['b1']);
  });

  it('a parent given as checked whose children are not all checked is completed downwards', () => {
    expect(sorted(completeChecked(model, ['a3']).checked)).toEqual(['a3', 'a31']);
  });

  it('unchecking a node unchecks those under it and its parents, which would check it again', () => {
    const checked = completeChecked(model, ['a']).checked;
    const next = completeChecked(model, toggleChecked(checked, node('a31'), false));
    expect(sorted(next.checked)).toEqual(['a1']);
    expect(sorted(next.half)).toEqual(['a']);
  });

  it('checking a node checks those under it that take part', () => {
    const next = completeChecked(model, toggleChecked(new Set(), node('a'), true));
    expect(sorted(next.checked)).toEqual(['a', 'a1', 'a3', 'a31']);
  });

  it('unchecking stops at a parent that takes no part', () => {
    const next = toggleChecked(new Set(['b', 'b1']), node('b1'), false);
    expect(sorted(next)).toEqual(['b']);
  });

  it('C5, C6: the keys come in the order of the tree, and after them the ones that have no node', () => {
    expect(orderedKeys(model, new Set(['c', 'a31', 'a1']), ['zz', 'c', 'yy'])).toEqual(['a1', 'a31', 'c', 'zz', 'yy']);
    const twice = buildModel([{ key: 1 }, { key: 1 }]);
    expect(orderedKeys(twice, new Set([1]), [])).toEqual([1]);
  });
});

describe('moving about', () => {
  const rows = ['a', 'b', 'c', 'd'];

  it('K11, D4: the rows between two, whichever comes first', () => {
    expect(rowsBetween(rows, 'b', 'd')).toEqual(['b', 'c', 'd']);
    expect(rowsBetween(rows, 'd', 'b')).toEqual(['b', 'c', 'd']);
    expect(rowsBetween(rows, 'gone', 'c')).toEqual(['c']);
    expect(rowsBetween(rows, 'a', 'gone')).toEqual(['gone']);
  });

  const texts = ['apple', 'banana', 'avocado', 'blueberry'];

  it('K9: the next row that starts with the characters, going round', () => {
    expect(typeaheadIndex(texts, 0, 'a')).toBe(2);
    expect(typeaheadIndex(texts, 2, 'a')).toBe(0);
    expect(typeaheadIndex(texts, 0, 'B')).toBe(1);
    expect(typeaheadIndex(texts, 0, 'z')).toBe(-1);
    expect(typeaheadIndex([], -1, 'a')).toBe(-1);
  });

  it('K9: with several characters the row at hand may still match', () => {
    expect(typeaheadIndex(texts, 2, 'av')).toBe(2);
    expect(typeaheadIndex(texts, 1, 'bl')).toBe(3);
  });

  it('K9: the same character again walks through the rows that start with it', () => {
    expect(typeaheadIndex(texts, 1, 'bb')).toBe(3);
    expect(typeaheadIndex(texts, 3, 'bbb')).toBe(1);
  });

  it('G2: the upper quarter is before, the lower after, the middle into', () => {
    expect([2, 12, 22].map((offset) => dropRelative(offset, 24, false))).toEqual([-1, 0, 1]);
  });

  it('G2: after an open node with children would show above them, so there the lower part is into it', () => {
    expect(dropRelative(22, 24, true)).toBe(0);
  });

  it('G3: a node cannot take itself or anything it stands over', () => {
    expect(canReceive(node('a'), node('a'))).toBe(false);
    expect(canReceive(node('a'), node('a31'))).toBe(false);
    expect(canReceive(node('a31'), node('a'))).toBe(true);
  });

  it('G7: up and down among the siblings, in to the one above, out after the parent', () => {
    const drop = (key: string, way: 'up' | 'down' | 'in' | 'out') => {
      const found = keyboardDrop(model.roots, node(key), way);
      return found && [found.target.key, found.relative];
    };
    expect(drop('a2', 'up')).toEqual(['a1', -1]);
    expect(drop('a2', 'down')).toEqual(['a3', 1]);
    expect(drop('a2', 'in')).toEqual(['a1', 0]);
    expect(drop('a2', 'out')).toEqual(['a', 1]);
    expect(drop('c', 'up')).toEqual(['b', -1]);
    expect(drop('a', 'up')).toBeUndefined();
    expect(drop('c', 'down')).toBeUndefined();
    expect(drop('a1', 'in')).toBeUndefined();
    expect(drop('c', 'out')).toBeUndefined();
  });
});
