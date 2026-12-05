// Data of the Tree page. The API, methods and token tables are checked against the sources by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });

export const demos: DemoMeta[] = [
  { slug: 'basic', title: l('Basic', 'Базовый пример', '基本用法'), description: l('A click on a title selects, a click on a box checks. <code>expandedKeys</code> sets what is open at first.', 'Клик по названию выбирает узел, клик по квадратику отмечает. <code>expandedKeys</code> задаёт, что открыто сначала.', '点击标题选中节点，点击复选框勾选。<code>expandedKeys</code> 指定初始展开的节点。') },
  { slug: 'controlled', title: l('Controlled', 'Управляемое состояние', '受控'), description: l('<code>bind:expandedKeys</code>, <code>bind:selectedKeys</code> and <code>bind:checkedKeys</code> keep the state in your page.', '<code>bind:expandedKeys</code>, <code>bind:selectedKeys</code> и <code>bind:checkedKeys</code> держат состояние на вашей странице.', '通过 <code>bind:expandedKeys</code>、<code>bind:selectedKeys</code> 和 <code>bind:checkedKeys</code> 在页面中管理状态。') },
  { slug: 'checkable', title: l('Checkable', 'Галочки', '可勾选'), description: l('A check goes down to the children and up to the parents. With <code>checkStrictly</code> every node is on its own and the value is <code>{ checked, halfChecked }</code>.', 'Галочка переходит вниз на детей и вверх на родителей. С <code>checkStrictly</code> каждый узел сам по себе, а значение имеет вид <code>{ checked, halfChecked }</code>.', '勾选会向下传递给子节点，向上影响父节点。使用 <code>checkStrictly</code> 时各节点相互独立，值为 <code>{ checked, halfChecked }</code>。') },
  { slug: 'disabled', title: l('Disabled', 'Выключенные узлы', '禁用'), description: l('A whole tree or a single node can be disabled; a node can have a box that cannot change, no box, or be not selectable.', 'Выключить можно всё дерево или один узел; у узла может быть неизменяемый квадратик, не быть квадратика или быть запрет выбора.', '可禁用整棵树或单个节点；节点还可以有不可更改的复选框、没有复选框或不可选中。') },
  { slug: 'icons', title: l('Icons', 'Значки', '图标'), description: l('<code>showIcon</code> draws the <code>icon</code> of a node or of the tree; <code>switcherIcon</code> replaces the expand mark.', '<code>showIcon</code> рисует <code>icon</code> узла или дерева; <code>switcherIcon</code> заменяет значок раскрытия.', '<code>showIcon</code> 显示节点或整棵树的 <code>icon</code>；<code>switcherIcon</code> 替换展开图标。') },
  { slug: 'lines', title: l('Lines', 'Линии', '连接线'), description: l('<code>showLine</code> draws connecting lines; <code>showLeafIcon</code> puts a file icon (or your own) on a leaf.', '<code>showLine</code> рисует соединительные линии; <code>showLeafIcon</code> ставит у листа значок файла (или ваш).', '<code>showLine</code> 显示连接线；<code>showLeafIcon</code> 在叶子节点显示文件图标（或自定义图标）。') },
  { slug: 'block', title: l('Block nodes', 'Узлы во всю ширину', '节点占满一行'), description: l('With <code>blockNode</code> the whole rest of a row is the title.', 'С <code>blockNode</code> названием становится весь остаток строки.', '使用 <code>blockNode</code> 时，标题占据整行剩余空间。') },
  { slug: 'title', title: l('Custom titles', 'Свои названия', '自定义标题'), description: l('The <code>titleRender</code> snippet draws every title. It gets the node, with your own object in <code>data</code>.', 'Snippet <code>titleRender</code> рисует каждое название. Он получает узел, а в <code>data</code> лежит ваш объект.', '<code>titleRender</code> snippet 负责渲染每个标题。它接收节点信息，<code>data</code> 中是你的原始对象。') },
  { slug: 'search', title: l('Searchable', 'Поиск', '可搜索'), description: l('<code>filterTreeNode</code> highlights; <code>scrollTo</code> with <code>autoExpand</code> opens the way to a match.', '<code>filterTreeNode</code> подсвечивает; <code>scrollTo</code> с <code>autoExpand</code> раскрывает путь к найденному.', '<code>filterTreeNode</code> 用于高亮；<code>scrollTo</code> 配合 <code>autoExpand</code> 展开到匹配节点。') },
  { slug: 'async', title: l('Load on demand', 'Подгрузка веток', '异步加载'), description: l('With <code>loadData</code> a node is loaded when it opens: a spinner shows until the promise ends.', 'С <code>loadData</code> узел подгружается при раскрытии: пока promise не завершён, крутится индикатор.', '使用 <code>loadData</code> 时节点在展开时加载：promise 结束前显示加载图标。') },
  { slug: 'virtual', title: l('Virtual scrolling', 'Виртуальная прокрутка', '虚拟滚动'), description: l('With a <code>height</code> the tree scrolls and only the rows in view are drawn; <code>scrollTo</code> goes to a node.', 'С <code>height</code> дерево прокручивается и рисует только видимые строки; <code>scrollTo</code> переходит к узлу.', '设置 <code>height</code> 后树可滚动，只渲染可见行；<code>scrollTo</code> 跳转到指定节点。') },
  { slug: 'drag', title: l('Dragging', 'Перетаскивание', '拖拽'), description: l('<code>draggable</code> lets nodes move; <code>ondrop</code> says where one landed and your page changes the data.', '<code>draggable</code> разрешает переносить узлы; <code>ondrop</code> сообщает, куда попал узел, а данные меняет ваша страница.', '<code>draggable</code> 允许拖动节点；<code>ondrop</code> 告知放置位置，数据由你的页面修改。') },
  { slug: 'markup', title: l('Nodes as markup', 'Узлы разметкой', '用标记编写节点'), description: l('<code>TreeNode</code> components give the same tree as <code>treeData</code>. For large trees use <code>treeData</code>.', 'Компоненты <code>TreeNode</code> дают такое же дерево, что и <code>treeData</code>. Для больших деревьев берите <code>treeData</code>.', '<code>TreeNode</code> 组件与 <code>treeData</code> 生成同样的树。大型树请使用 <code>treeData</code>。') },
  { slug: 'directory', title: l('Directory', 'Папки и файлы', '目录'), description: l('<code>DirectoryTree</code> looks like a file manager. With <code>multiple</code>, Ctrl or Cmd adds a node and Shift selects a range.', '<code>DirectoryTree</code> выглядит как файловый менеджер. С <code>multiple</code> Ctrl или Cmd добавляет узел, а Shift выбирает диапазон.', '<code>DirectoryTree</code> 呈现文件管理器样式。使用 <code>multiple</code> 时，Ctrl 或 Cmd 增加选中项，Shift 选择范围。') },
  { slug: 'semantic', title: l('Classes and styles', 'Классы и стили', '自定义类名与样式'), description: l('<code>classNames</code> and <code>styles</code> address <code>root</code>, <code>item</code>, <code>itemSwitcher</code>, <code>itemIcon</code> and <code>itemTitle</code>.', '<code>classNames</code> и <code>styles</code> адресуют <code>root</code>, <code>item</code>, <code>itemSwitcher</code>, <code>itemIcon</code> и <code>itemTitle</code>.', '<code>classNames</code> 与 <code>styles</code> 作用于 <code>root</code>、<code>item</code>、<code>itemSwitcher</code>、<code>itemIcon</code> 和 <code>itemTitle</code>。') }
];

const row = (name: string, type: string, def: string, en: string, ru: string, zh: string): ApiRow => ({ name, type, default: def, description: l(en, ru, zh) });

const SNIPPET = 'Snippet<[TreeNodeInfo]>';

export const apiRows: ApiRow[] = [
  row('treeData', 'TreeDataNode[]', '[]', 'The nodes. Every key is unique in the tree.', 'Узлы. Каждый ключ уникален в дереве.', '节点数据。每个 key 在树中唯一。'),
  row('fieldNames', '{ key?, title?, children? }', '—', 'Other names for these three fields of the data.', 'Другие имена этих трёх полей в данных.', '自定义这三个字段在数据中的名称。'),
  row('expandedKeys', 'TreeKey[]', '—', 'The open nodes; <code>bind:expandedKeys</code> follows them.', 'Раскрытые узлы; <code>bind:expandedKeys</code> следит за ними.', '展开的节点；可用 <code>bind:expandedKeys</code> 双向绑定。'),
  row('selectedKeys', 'TreeKey[]', '[]', 'The selected nodes.', 'Выбранные узлы.', '选中的节点。'),
  row('checkedKeys', 'TreeKey[] | { checked, halfChecked }', '[]', 'The checked nodes. With <code>checkStrictly</code> the value is the object.', 'Отмеченные узлы. С <code>checkStrictly</code> значение — объект.', '勾选的节点。使用 <code>checkStrictly</code> 时为对象形式。'),
  row('loadedKeys', 'TreeKey[]', '[]', 'The nodes whose children were loaded.', 'Узлы, дети которых уже подгружены.', '子节点已加载的节点。'),
  row('defaultExpandAll', 'boolean', 'false', 'Open every node once, at the start, when <code>expandedKeys</code> is not set.', 'Один раз в начале раскрыть всё, если <code>expandedKeys</code> не задан.', '未设置 <code>expandedKeys</code> 时，初始化时展开所有节点。'),
  row('defaultExpandParent', 'boolean', 'true', 'At the start, open the parents of the open keys too.', 'В начале раскрыть и родителей раскрытых ключей.', '初始化时同时展开已展开节点的父节点。'),
  row('autoExpandParent', 'boolean', 'false', 'When <code>expandedKeys</code> changes from outside, open the parents too.', 'При изменении <code>expandedKeys</code> извне раскрывать и родителей.', '<code>expandedKeys</code> 从外部变化时同时展开父节点。'),
  row('selectable', 'boolean', 'true', 'Whether nodes can be selected.', 'Можно ли выбирать узлы.', '节点是否可选中。'),
  row('multiple', 'boolean', 'false', 'More than one selected node.', 'Можно выбрать несколько узлов.', '是否可多选。'),
  row('checkable', 'boolean', 'false', 'A box before every title.', 'Квадратик перед каждым названием.', '在标题前显示复选框。'),
  row('checkStrictly', 'boolean', 'false', 'A check does not touch parents or children.', 'Галочка не трогает родителей и детей.', '勾选不影响父节点和子节点。'),
  row('disabled', 'boolean', 'false', 'Nothing can be selected, checked or dragged; the tree can still be read and opened.', 'Ничего нельзя выбрать, отметить или перетащить; читать и раскрывать дерево можно.', '不可选中、勾选或拖动；仍可阅读和展开。'),
  row('blockNode', 'boolean', 'false', 'A title fills the rest of its row.', 'Название занимает остаток строки.', '标题占满行的剩余空间。'),
  row('showLine', 'boolean | { showLeafIcon?: boolean | Snippet }', 'false', 'Connecting lines.', 'Соединительные линии.', '显示连接线。'),
  row('showIcon', 'boolean', 'false', 'Draw the icons of the nodes.', 'Рисовать значки узлов.', '显示节点图标。'),
  row('icon', SNIPPET, '—', 'The icon of a node that has none of its own.', 'Значок узла, у которого нет своего.', '没有自带图标的节点使用的图标。'),
  row('switcherIcon', SNIPPET, '—', 'Replaces the expand mark.', 'Заменяет значок раскрытия.', '替换展开图标。'),
  row('switcherLoadingIcon', 'Snippet', '—', 'Replaces the spinner of a loading node.', 'Заменяет индикатор загрузки узла.', '替换节点加载中的图标。'),
  row('titleRender', SNIPPET, '—', 'Draws every title.', 'Рисует каждое название.', '自定义标题渲染。'),
  row('loadData', '(node: TreeNodeInfo) => Promise<unknown>', '—', 'Loads the children of a node; your page puts them into <code>treeData</code>. A rejected promise closes the node.', 'Подгружает детей узла; страница кладёт их в <code>treeData</code>. Отклонённый promise закрывает узел.', '加载节点的子节点；由页面写入 <code>treeData</code>。promise 被拒绝时节点收起。'),
  row('filterTreeNode', '(node: TreeNodeInfo) => boolean', '—', 'The nodes it returns <code>true</code> for are highlighted. Nothing is hidden.', 'Узлы, для которых вернулось <code>true</code>, подсвечиваются. Ничего не скрывается.', '返回 <code>true</code> 的节点会高亮显示，不会隐藏任何节点。'),
  row('height', 'number', '—', 'The greatest height of the scroll area, in pixels. Without it the tree grows.', 'Наибольшая высота области прокрутки в пикселях. Без неё дерево растёт.', '滚动区域的最大高度（像素）。未设置时树随内容增高。'),
  row('virtual', 'boolean', 'true', 'With <code>height</code>, draw only the rows in view.', 'С <code>height</code> рисовать только видимые строки.', '设置 <code>height</code> 时只渲染可见行。'),
  row('scrollWidth', 'number', '—', 'The least width of the content, for a horizontal scroll.', 'Наименьшая ширина содержимого для горизонтальной прокрутки.', '内容的最小宽度，用于水平滚动。'),
  row('draggable', 'boolean | ((node) => boolean) | { icon?, nodeDraggable? }', 'false', 'Nodes can be moved, with the mouse or with Alt and the arrows.', 'Узлы можно переносить мышью или клавишами Alt и стрелками.', '节点可移动：鼠标拖动或 Alt 加方向键。'),
  row('allowDrop', '({ dragNode, dropNode, dropPosition }) => boolean', '—', 'Whether a place may take the node; <code>dropPosition</code> is -1 before, 0 into, 1 after.', 'Можно ли положить узел в это место; <code>dropPosition</code>: -1 перед, 0 внутрь, 1 после.', '是否允许放置；<code>dropPosition</code> 为 -1 之前、0 内部、1 之后。'),
  row('children', 'Snippet', '—', '<code>TreeNode</code> components, used when <code>treeData</code> is empty.', 'Компоненты <code>TreeNode</code>; используются, когда <code>treeData</code> пуст.', '<code>TreeNode</code> 组件，在 <code>treeData</code> 为空时使用。'),
  row('class', 'string', '—', 'An additional CSS class of the root.', 'Дополнительный CSS-класс корня.', '根元素附加的类名。'),
  row('style', 'string', '—', 'Inline style of the root.', 'Инлайн-стиль корня.', '根元素的内联样式。'),
  row('classNames', "Partial<Record<'root' | 'item' | 'itemSwitcher' | 'itemIcon' | 'itemTitle', string>>", '—', 'Extra classes for the parts.', 'Дополнительные классы частей.', '各部分的附加类名。'),
  row('styles', "Partial<Record<'root' | 'item' | 'itemSwitcher' | 'itemIcon' | 'itemTitle', Record<string, string | number>>>", '—', 'Inline styles for the parts.', 'Инлайн-стили частей.', '各部分的内联样式。'),
  row('onexpand', '(expandedKeys, { expanded, node }) => void', '—', 'After the user opens or closes a node.', 'После того как пользователь раскрыл или свернул узел.', '用户展开或收起节点后。'),
  row('onselect', '(selectedKeys, { selected, node, selectedNodes, event }) => void', '—', 'After the user changes the selection.', 'После изменения выбора пользователем.', '用户改变选中项后。'),
  row('oncheck', '(checkedKeys, { checked, node, checkedNodes, halfCheckedKeys, event }) => void', '—', 'After the user checks or unchecks.', 'После того как пользователь поставил или снял галочку.', '用户勾选或取消勾选后。'),
  row('onload', '(loadedKeys, { node }) => void', '—', 'After a node was loaded.', 'После подгрузки узла.', '节点加载完成后。'),
  row('ondoubleclick', '({ node, event }) => void', '—', 'A double click on a title.', 'Двойной клик по названию.', '双击标题时。'),
  row('onrightclick', '({ node, event }) => void', '—', 'A right click on a title. Call <code>event.preventDefault()</code> to show your own menu.', 'Правый клик по названию. Чтобы показать своё меню, вызовите <code>event.preventDefault()</code>.', '右键点击标题时。显示自定义菜单请调用 <code>event.preventDefault()</code>。'),
  row('ondragstart', '({ node, event }) => void', '—', 'A drag begins.', 'Начало перетаскивания.', '开始拖动时。'),
  row('ondragenter', '({ node, event, expandedKeys }) => void', '—', 'The dragged node comes over a node.', 'Переносимый узел оказался над узлом.', '拖动节点进入某节点时。'),
  row('ondragover', '({ node, event }) => void', '—', 'While it is over a node that may take it.', 'Пока он над узлом, который может его принять.', '位于可放置节点上方时。'),
  row('ondragleave', '({ node, event }) => void', '—', 'It leaves a node.', 'Он ушёл с узла.', '离开节点时。'),
  row('ondragend', '({ node, event }) => void', '—', 'The drag ends.', 'Конец перетаскивания.', '拖动结束时。'),
  row('ondrop', '({ node, dragNode, dragNodesKeys, dropPosition, dropToGap, event }) => void', '—', 'A node was dropped. The tree moves nothing: change <code>treeData</code> here.', 'Узел отпустили. Само дерево ничего не переносит: измените здесь <code>treeData</code>.', '节点被放下。树不会移动数据：请在此修改 <code>treeData</code>。'),
  row('native attributes', 'HTMLAttributes<HTMLDivElement>', '—', 'Go to the root; <code>aria-label</code> or <code>aria-labelledby</code> names the tree.', 'Попадают в корень; <code>aria-label</code> или <code>aria-labelledby</code> дают дереву имя.', '透传到根元素；用 <code>aria-label</code> 或 <code>aria-labelledby</code> 为树命名。')
];

export const directoryRows: ApiRow[] = [
  row('expandAction', "false | 'click' | 'doubleClick'", "'click'", 'How a folder opens by the pointer. <code>DirectoryTree</code> also has <code>showIcon</code> and <code>blockNode</code> on by default.', 'Как папка открывается мышью. У <code>DirectoryTree</code> по умолчанию включены <code>showIcon</code> и <code>blockNode</code>.', '鼠标展开文件夹的方式。<code>DirectoryTree</code> 默认开启 <code>showIcon</code> 和 <code>blockNode</code>。')
];

export const nodeRows: ApiRow[] = [
  row('key', 'string | number', '—', 'Unique in the whole tree.', 'Уникален во всём дереве.', '在整棵树中唯一。'),
  row('title', 'string | number | Snippet<[TreeNodeInfo]>', "'---'", 'The title.', 'Название.', '标题。'),
  row('children', 'TreeDataNode[] | Snippet', '—', 'The nodes inside; for <code>TreeNode</code>, the <code>TreeNode</code>s inside.', 'Вложенные узлы; у <code>TreeNode</code> — вложенные <code>TreeNode</code>.', '子节点；<code>TreeNode</code> 中为嵌套的 <code>TreeNode</code>。'),
  row('disabled', 'boolean', 'false', 'The node cannot be selected, checked or dragged.', 'Узел нельзя выбрать, отметить или перетащить.', '节点不可选中、勾选或拖动。'),
  row('disableCheckbox', 'boolean', 'false', 'Its box cannot change.', 'Квадратик нельзя изменить.', '复选框不可更改。'),
  row('checkable', 'boolean', '—', '<code>false</code>: no box.', '<code>false</code>: без квадратика.', '<code>false</code>：不显示复选框。'),
  row('selectable', 'boolean', '—', '<code>false</code>: the node cannot be selected.', '<code>false</code>: узел нельзя выбрать.', '<code>false</code>：节点不可选中。'),
  row('isLeaf', 'boolean', '—', '<code>true</code>: never has children; <code>false</code>: can open without them.', '<code>true</code>: детей не бывает; <code>false</code>: раскрывается и без них.', '<code>true</code>：没有子节点；<code>false</code>：即使没有也可展开。'),
  row('icon', SNIPPET, '—', 'The icon of the node.', 'Значок узла.', '节点图标。'),
  row('switcherIcon', SNIPPET, '—', 'The expand mark of the node.', 'Значок раскрытия узла.', '节点的展开图标。'),
  row('class, style', 'string', '—', 'On the row of the node.', 'На строке узла.', '应用于节点所在行。')
];

const method = (name: string, type: string, en: string, ru: string, zh: string) => ({ name, type, description: l(en, ru, zh) });

export const methodRows = [
  method('scrollTo', '({ key, align?, offset?, autoExpand? }) => void', 'Scrolls to a node of a tree with a <code>height</code>; <code>autoExpand</code> opens its parents.', 'Прокручивает дерево с <code>height</code> к узлу; <code>autoExpand</code> раскрывает родителей.', '滚动到节点（需设置 <code>height</code>）；<code>autoExpand</code> 展开其父节点。'),
  method('getPath', '(key) => TreeNodeInfo[]', 'The nodes from a root down to the key.', 'Узлы от корня до ключа.', '返回从根到指定节点的路径。'),
  method('focus', '(options?: FocusOptions) => void', 'Focuses the node that holds the Tab stop.', 'Фокусирует узел, на котором стоит остановка Tab.', '聚焦持有 Tab 停靠点的节点。'),
  method('blur', '() => void', 'Takes the focus away from the tree.', 'Убирает фокус из дерева.', '移除树的焦点。')
];

const key = (keys: string, en: string, ru: string, zh: string) => ({ keys, description: l(en, ru, zh) });

export const keyRows = [
  key('↑ ↓', 'The previous or the next node.', 'Предыдущий или следующий узел.', '上一个或下一个节点。'),
  key('→', 'Opens a node; on an open one goes to its first child.', 'Раскрывает узел; на раскрытом переходит к первому ребёнку.', '展开节点；已展开时进入第一个子节点。'),
  key('←', 'Closes a node; on a closed one or a leaf goes to the parent.', 'Сворачивает узел; на свёрнутом или листе переходит к родителю.', '收起节点；已收起或叶子节点时回到父节点。'),
  key('Home, End', 'The first, the last node in sight.', 'Первый и последний видимый узел.', '第一个、最后一个可见节点。'),
  key('Page Up, Page Down', 'One view of rows.', 'На одну видимую область строк.', '翻一屏。'),
  key('Enter', 'Selects or deselects; on a node that cannot be selected, opens or closes.', 'Выбирает или снимает выбор; на невыбираемом узле раскрывает или сворачивает.', '选中或取消；不可选中的节点上展开或收起。'),
  key('Space', 'Checks or unchecks; without a box, the same as selection.', 'Ставит или снимает галочку; без квадратика действует как выбор.', '勾选或取消勾选；没有复选框时等同选中。'),
  key('*', 'Opens all the siblings.', 'Раскрывает всех соседей.', '展开所有同级节点。'),
  key('a, b, c …', 'Goes to the next node whose title starts with the typed characters.', 'Переходит к следующему узлу, название которого начинается с набранного.', '跳到标题以所输入字符开头的下一个节点。'),
  key('Shift + ↑ ↓', 'With <code>multiple</code>: moves and toggles the selection.', 'С <code>multiple</code>: перемещает и переключает выбор.', '<code>multiple</code> 时移动并切换选中。'),
  key('Shift + Space', 'With <code>multiple</code>: selects from the last selected node.', 'С <code>multiple</code>: выбирает от последнего выбранного узла.', '<code>multiple</code> 时从上次选中节点开始范围选择。'),
  key('Ctrl/⌘ + A', 'With <code>multiple</code>: selects all nodes in sight, or none.', 'С <code>multiple</code>: выбирает все видимые узлы или снимает выбор.', '<code>multiple</code> 时全选可见节点或全部取消。'),
  key('Alt + ↑ ↓', 'On a draggable node: moves it among its siblings.', 'На переносимом узле: двигает его среди соседей.', '可拖动节点：在同级间移动。'),
  key('Alt + → ←', 'Into the node above, or out after its parent.', 'Вкладывает в узел выше или выносит после родителя.', '移入上方节点，或移出到父节点之后。')
];

const token = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });

export const tokenRows: TokenRow[] = [
  token('--ads-tree-title-height', '24px', 'Height of a title line.', 'Высота строки названия.', '标题行高度。'),
  token('--ads-tree-indent', '24px', 'Width of one level; 16 px below 400 px of window width.', 'Ширина одного уровня; уже 400 px окна — 16 px.', '每级缩进；窗口窄于 400 px 时为 16 px。'),
  token('--ads-tree-switcher-size', '24px', 'Width of the expand mark and of the drag handle.', 'Ширина значка раскрытия и ручки переноса.', '展开图标与拖动手柄宽度。'),
  token('--ads-tree-node-gap', '4px', 'Space under a row.', 'Отступ под строкой.', '行下间距。'),
  token('--ads-tree-node-radius', 'var(--ads-radius-md)', 'Corners of a title.', 'Скругление названия.', '标题圆角。'),
  token('--ads-tree-node-hover-bg', 'rgba(0, 0, 0, 0.04)', 'Background under the pointer.', 'Фон под указателем.', '悬停背景。'),
  token('--ads-tree-node-selected-bg', '#e6f4ff', 'Background of a selected title.', 'Фон выбранного названия.', '选中标题背景。'),
  token('--ads-tree-node-selected-color', 'var(--ads-color-text)', 'Text of a selected title.', 'Текст выбранного названия.', '选中标题文字颜色。'),
  token('--ads-tree-directory-selected-bg', 'var(--ads-color-primary-solid)', 'Fill of a selected row of a DirectoryTree.', 'Заливка выбранной строки DirectoryTree.', 'DirectoryTree 选中行背景。'),
  token('--ads-tree-directory-selected-color', 'var(--ads-color-text-inverse)', 'Text on that fill.', 'Текст на этой заливке.', '该背景上的文字颜色。'),
  token('--ads-tree-line-color', 'var(--ads-color-border)', 'Color of the connecting lines.', 'Цвет соединительных линий.', '连接线颜色。'),
  token('--ads-tree-filter-color', 'var(--ads-color-primary-text)', 'Color of a highlighted title.', 'Цвет подсвеченного названия.', '高亮标题颜色。'),
  token('--ads-tree-drop-color', 'var(--ads-color-primary)', 'The mark of the place a dragged node will take.', 'Метка места, куда встанет переносимый узел.', '拖放位置标记颜色。')
];
