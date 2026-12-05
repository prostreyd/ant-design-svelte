// Components written as markup that draw nothing where they stand (a `TreeNode`): they register with their owner, which
// draws them itself and needs them in the order they were written (specs/tree.md, M1 to M4). `Menu` and `Select` have code of
// their own for this and can move here later.
import { untrack } from 'svelte';

export interface MarkupEntry {
  /** The invisible element the component leaves in the markup; its position is the position of the component. */
  node: () => Element | null;
}

export interface MarkupRegistry<T extends MarkupEntry> {
  /** Adds a component; returns the function that removes it. Called while the component is created, so a server render has it. */
  register(entry: T): () => void;
  /** The registered components in the order of the markup. Reading it follows every change. */
  entries(): T[];
  /** Reads the order again when the markup under `element` moves. Returns the function that stops the watching. */
  watch(element: Element): () => void;
}

// `Node.DOCUMENT_POSITION_FOLLOWING`, written out so that nothing here needs the `Node` global (a server render).
const FOLLOWING = 4;

function byPosition(a: MarkupEntry, b: MarkupEntry): number {
  const first = a.node();
  const second = b.node();
  // Without a document (a server) the order of registering is the order of the markup.
  if (!first || !second || first === second) return 0;
  return first.compareDocumentPosition(second) & FOLLOWING ? -1 : 1;
}

export function createMarkupRegistry<T extends MarkupEntry>(): MarkupRegistry<T> {
  // A plain array and a counter: a read of state in the teardown of a removed component does not see a creation of the
  // same update (specs/select.md).
  const registered: T[] = [];
  let changes = 0;
  let version = $state(0);
  const changed = () => untrack(() => (version = ++changes));

  return {
    register(entry) {
      registered.push(entry);
      changed();
      return () => {
        registered.splice(registered.indexOf(entry), 1);
        changed();
      };
    },
    entries() {
      void version;
      return [...registered].sort(byPosition);
    },
    watch(element) {
      const observer = new MutationObserver(changed);
      observer.observe(element, { childList: true, subtree: true });
      return () => observer.disconnect();
    }
  };
}
