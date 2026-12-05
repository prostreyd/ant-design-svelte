import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { SemanticStyle } from '../internal/semantic.js';
import type { DropRelative } from '../internal/tree-core/move.js';
import type { TreeKey } from '../internal/tree-core/model.js';
import type { RowAlign } from '../internal/vlist/geometry.js';

export type { TreeKey, DropRelative as TreeDropPosition };

/** The title of a node: text, a number, or a snippet that is told about the node. */
export type TreeTitle = string | number | Snippet<[TreeNodeInfo]>;

/**
 * A node as data. Other fields of the application stay on the object and are in `data` of what snippets and callbacks get.
 * With `fieldNames` the key, the title and the children may have other names.
 */
export interface TreeDataNode {
  /** Unique in the whole tree. */
  key?: TreeKey;
  /** Default: `'---'`. */
  title?: TreeTitle;
  children?: readonly TreeDataNode[];
  disabled?: boolean;
  /** The box of the node cannot be changed. */
  disableCheckbox?: boolean;
  /** `false`: no box in a checkable tree. */
  checkable?: boolean;
  /** `false`: the node cannot be selected. */
  selectable?: boolean;
  /** `true`: never has children. `false`: can be opened even without them. */
  isLeaf?: boolean;
  /** The icon of this node, shown with `showIcon`. */
  icon?: Snippet<[TreeNodeInfo]>;
  /** The expand mark of this node. */
  switcherIcon?: Snippet<[TreeNodeInfo]>;
  class?: string;
  style?: string;
}

/** The object of a node with the fields of the application. */
export type TreeNodeData = TreeDataNode & { [field: string]: unknown };

/** The names of the three fields of `treeData`. */
export interface TreeFieldNames {
  key?: string;
  title?: string;
  children?: string;
}

/** What snippets and callbacks are told about a node. */
export interface TreeNodeInfo {
  key: TreeKey;
  title: TreeTitle;
  /** The object of the node in `treeData`; for a `TreeNode` written as markup, its props. */
  data: TreeNodeData;
  /** 0 for a root. */
  level: number;
  /** The way from the top as indexes, such as `0-1-0`. */
  pos: string;
  expanded: boolean;
  selected: boolean;
  checked: boolean;
  halfChecked: boolean;
  loading: boolean;
  loaded: boolean;
  disabled: boolean;
  isLeaf: boolean;
}

/** The checked nodes of a tree with `checkStrictly`. */
export interface TreeCheckedKeys {
  checked: TreeKey[];
  halfChecked: TreeKey[];
}

export interface TreeExpandInfo {
  expanded: boolean;
  node: TreeNodeInfo;
}

export interface TreeSelectInfo {
  selected: boolean;
  node: TreeNodeInfo;
  selectedNodes: TreeNodeData[];
  event: Event;
}

export interface TreeCheckInfo {
  checked: boolean;
  node: TreeNodeInfo;
  checkedNodes: TreeNodeData[];
  halfCheckedKeys: TreeKey[];
  event: Event;
}

export interface TreeNodeEvent {
  node: TreeNodeInfo;
  event: MouseEvent;
}

export interface TreeDragInfo {
  /** The node under the pointer; at the start and the end of a drag, the node that is dragged. */
  node: TreeNodeInfo;
  event: DragEvent;
}

export interface TreeDragEnterInfo extends TreeDragInfo {
  expandedKeys: TreeKey[];
}

export interface TreeDropInfo {
  /** The node the dragged one is dropped on. */
  node: TreeNodeInfo;
  dragNode: TreeNodeInfo;
  /** The keys of the dragged node and of everything under it. */
  dragNodesKeys: TreeKey[];
  /** The index of `node` among its siblings, minus 1 for before it and plus 1 for after it. */
  dropPosition: number;
  /** `false`: dropped into `node`. */
  dropToGap: boolean;
  /** A `KeyboardEvent` when the node was moved by keys. */
  event: DragEvent | KeyboardEvent;
}

export interface TreeAllowDropInfo {
  dragNode: TreeNodeInfo;
  dropNode: TreeNodeInfo;
  /** `-1`: before the node, `0`: into it, `1`: after it. */
  dropPosition: DropRelative;
}

export interface TreeDraggableOptions {
  /** The handle before a node; `false`: none. */
  icon?: Snippet | false;
  nodeDraggable?: (node: TreeNodeData) => boolean;
}

export type TreeDraggable = boolean | ((node: TreeNodeData) => boolean) | TreeDraggableOptions;

export interface TreeShowLine {
  /** An icon for the leaves instead of the short line: `true` for a file, or your own. */
  showLeafIcon?: boolean | Snippet<[TreeNodeInfo]>;
}

export interface TreeScrollOptions {
  key: TreeKey;
  align?: RowAlign;
  offset?: number;
  /** Open the parents of the node first. */
  autoExpand?: boolean;
}

export type TreeSemanticName = 'root' | 'item' | 'itemSwitcher' | 'itemIcon' | 'itemTitle';

export type TreeClassNames = Partial<Record<TreeSemanticName, string>>;

export type TreeStyles = Partial<Record<TreeSemanticName, SemanticStyle>>;

export interface TreeProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    | 'children'
    | 'class'
    | 'style'
    | 'onselect'
    | 'onload'
    | 'ondrop'
    | 'ondragstart'
    | 'ondragenter'
    | 'ondragover'
    | 'ondragleave'
    | 'ondragend'
    | 'draggable'
  > {
  /** The nodes. With a non-empty list the `TreeNode` markup is ignored. */
  treeData?: readonly TreeDataNode[] | readonly object[];
  fieldNames?: TreeFieldNames;
  /** The open nodes. `bind:expandedKeys` for two-way use; a plain value is the initial one. */
  expandedKeys?: TreeKey[];
  selectedKeys?: TreeKey[];
  /** An object with `checkStrictly`, else a list. */
  checkedKeys?: TreeKey[] | TreeCheckedKeys;
  loadedKeys?: TreeKey[];
  /** Open every node once, at mount, when `expandedKeys` is not set. */
  defaultExpandAll?: boolean;
  /** At mount, open the parents of the open keys too. */
  defaultExpandParent?: boolean;
  /** When `expandedKeys` changes from outside, open the parents too. */
  autoExpandParent?: boolean;
  selectable?: boolean;
  multiple?: boolean;
  checkable?: boolean;
  /** A check does not touch parents or children. */
  checkStrictly?: boolean;
  disabled?: boolean;
  /** A title fills the rest of its row. */
  blockNode?: boolean;
  showLine?: boolean | TreeShowLine;
  showIcon?: boolean;
  icon?: Snippet<[TreeNodeInfo]>;
  switcherIcon?: Snippet<[TreeNodeInfo]>;
  switcherLoadingIcon?: Snippet;
  titleRender?: Snippet<[TreeNodeInfo]>;
  /** Loads the children of a node; the application puts them into `treeData`. */
  loadData?: (node: TreeNodeInfo) => Promise<unknown>;
  /** The nodes it returns `true` for are highlighted. */
  filterTreeNode?: (node: TreeNodeInfo) => boolean;
  /** The greatest height of the scroll area, in pixels. Without it the tree grows. */
  height?: number;
  /** With `height`, draw only the rows in view. */
  virtual?: boolean;
  /** The least width of the content, for a horizontal scroll. */
  scrollWidth?: number;
  draggable?: TreeDraggable;
  allowDrop?: (info: TreeAllowDropInfo) => boolean;
  /** `TreeNode`s. */
  children?: Snippet;
  class?: string;
  style?: string;
  classNames?: TreeClassNames;
  styles?: TreeStyles;
  onexpand?: (expandedKeys: TreeKey[], info: TreeExpandInfo) => void;
  onselect?: (selectedKeys: TreeKey[], info: TreeSelectInfo) => void;
  oncheck?: (checkedKeys: TreeKey[] | TreeCheckedKeys, info: TreeCheckInfo) => void;
  onload?: (loadedKeys: TreeKey[], info: { node: TreeNodeInfo }) => void;
  ondoubleclick?: (info: TreeNodeEvent) => void;
  onrightclick?: (info: TreeNodeEvent) => void;
  ondragstart?: (info: TreeDragInfo) => void;
  ondragenter?: (info: TreeDragEnterInfo) => void;
  ondragover?: (info: TreeDragInfo) => void;
  ondragleave?: (info: TreeDragInfo) => void;
  ondragend?: (info: TreeDragInfo) => void;
  ondrop?: (info: TreeDropInfo) => void;
}

/** How a folder of a `DirectoryTree` is opened by the pointer. */
export type TreeExpandAction = false | 'click' | 'doubleClick';

export interface DirectoryTreeProps extends TreeProps {
  expandAction?: TreeExpandAction;
}

export interface TreeNodeProps {
  key: TreeKey;
  title?: TreeTitle;
  /** The `TreeNode`s inside. */
  children?: Snippet;
  disabled?: boolean;
  disableCheckbox?: boolean;
  checkable?: boolean;
  selectable?: boolean;
  isLeaf?: boolean;
  icon?: Snippet<[TreeNodeInfo]>;
  switcherIcon?: Snippet<[TreeNodeInfo]>;
  class?: string;
  style?: string;
}
