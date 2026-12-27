// Data of the Table page. The API, method and token tables are checked against the sources by tests/docs/table-page.test.ts.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });
const demo = (slug: string, title: L10n, description: L10n, wide = true): DemoMeta => ({ slug, title, description, wide });

export const demos: DemoMeta[] = [
  demo('basic', l('Basic', 'Базовый пример', '基本用法'), l('<code>dataSource</code> and <code>columns</code>. A cell is drawn by a <code>render</code> snippet or by the text of <code>customRender</code>.', '<code>dataSource</code> и <code>columns</code>. Ячейку рисует сниппет <code>render</code> или текст из <code>customRender</code>.', '<code>dataSource</code> 与 <code>columns</code>。单元格由 <code>render</code> snippet 绘制，或使用 <code>customRender</code> 返回的文本。')),
  demo('markup', l('Columns as markup', 'Колонки разметкой', '标签式列'), l('<code>TableColumn</code> and <code>TableColumnGroup</code> instead of <code>columns</code>.', '<code>TableColumn</code> и <code>TableColumnGroup</code> вместо <code>columns</code>.', '用 <code>TableColumn</code> 和 <code>TableColumnGroup</code> 代替 <code>columns</code>。')),
  demo('selection', l('Selection', 'Выбор строк', '选择'), l('A box per row and one for the page; Shift selects a range; the menu holds the choices of <code>selections</code>.', 'Флажок у каждой строки и один на страницу; Shift выбирает диапазон; в меню — варианты из <code>selections</code>.', '每行一个复选框，表头一个控制本页；按住 Shift 可连续选择；菜单中是 <code>selections</code> 的选项。')),
  demo('radio', l('One row', 'Одна строка', '单选'), l('<code>type: \'radio\'</code> selects one row.', '<code>type: \'radio\'</code> выбирает одну строку.', '<code>type: \'radio\'</code> 只能选择一行。'), false),
  demo('sort-filter', l('Sort and filter', 'Сортировка и фильтры', '排序与筛选'), l('A click on a header sorts; the funnel opens the values. <code>onchange</code> tells what changed.', 'Клик по заголовку сортирует; воронка открывает значения. <code>onchange</code> сообщает, что изменилось.', '点击表头排序；漏斗图标打开筛选项。<code>onchange</code> 会告知变化。')),
  demo('multiple-sorter', l('Several sorters', 'Несколько сортировок', '多列排序'), l('With <code>sorter.multiple</code> the columns sort together; a larger number is compared first.', 'С <code>sorter.multiple</code> колонки сортируются вместе; большее число сравнивается первым.', '使用 <code>sorter.multiple</code> 时多列共同排序，数值大的优先比较。')),
  demo('filter-tree', l('Filter as a tree', 'Фильтр деревом', '树形筛选'), l('<code>filterMode: \'tree\'</code> shows grouped values; <code>filterSearch</code> adds a search field.', '<code>filterMode: \'tree\'</code> показывает значения группами; <code>filterSearch</code> добавляет поиск.', '<code>filterMode: \'tree\'</code> 分组显示筛选项；<code>filterSearch</code> 增加搜索框。'), false),
  demo('custom-filter', l('Own filter panel', 'Своя панель фильтра', '自定义筛选面板'), l('<code>filterDropdown</code> draws the panel; it gets <code>setSelectedKeys</code>, <code>confirm</code> and <code>clearFilters</code>.', '<code>filterDropdown</code> рисует панель; она получает <code>setSelectedKeys</code>, <code>confirm</code> и <code>clearFilters</code>.', '<code>filterDropdown</code> 绘制面板，可使用 <code>setSelectedKeys</code>、<code>confirm</code> 和 <code>clearFilters</code>。'), false),
  demo('ajax', l('Ajax', 'Ajax', '远程加载数据'), l('The server pages, sorts and filters: <code>pagination.total</code> larger than the data makes the data the page, <code>sorter: true</code> and <code>filters</code> without <code>onFilter</code> only report, and <code>onchange</code> asks for the page. An answer to an older request is dropped. The switch makes the server fail with "The server did not answer": <code>error</code> shows the failure in place of the rows, and Try again turns the switch off and asks again.', 'Сервер делит на страницы, сортирует и фильтрует: <code>pagination.total</code> больше данных — данные и есть страница, <code>sorter: true</code> и <code>filters</code> без <code>onFilter</code> только сообщают, а <code>onchange</code> запрашивает страницу. Ответ на устаревший запрос отбрасывается. Переключатель заставляет сервер отвечать ошибкой «The server did not answer»: <code>error</code> показывает её вместо строк, а Try again выключает переключатель и повторяет запрос.', '由服务端分页、排序和筛选：<code>pagination.total</code> 大于数据量时数据即为当前页，<code>sorter: true</code> 与不带 <code>onFilter</code> 的 <code>filters</code> 只上报变化，由 <code>onchange</code> 请求该页。过期请求的响应会被丢弃。开关会让服务端返回错误“The server did not answer”：<code>error</code> 在行的位置显示该错误，Try again 会关闭开关并重新请求。')),
  demo('size', l('Size and borders', 'Размер и рамки', '尺寸与边框'), l('<code>size</code>: large, medium, small. <code>bordered</code>, <code>title</code> and <code>footer</code>.', '<code>size</code>: large, medium, small. <code>bordered</code>, <code>title</code> и <code>footer</code>.', '<code>size</code>：large、medium、small。<code>bordered</code>、<code>title</code> 与 <code>footer</code>。')),
  demo('expand', l('Expanded rows', 'Раскрывающиеся строки', '可展开行'), l('<code>expandable.expandedRowRender</code> draws a row of details; <code>showExpandAll</code> opens them all.', '<code>expandable.expandedRowRender</code> рисует строку подробностей; <code>showExpandAll</code> раскрывает все.', '<code>expandable.expandedRowRender</code> 绘制详情行；<code>showExpandAll</code> 可一次全部展开。')),
  demo('tree-data', l('Tree data', 'Данные деревом', '树形数据'), l('Records with <code>children</code> open under their parent; <code>checkStrictly: false</code> selects them together.', 'Записи с <code>children</code> раскрываются под родителем; <code>checkStrictly: false</code> выбирает их вместе.', '带 <code>children</code> 的记录在父行下展开；<code>checkStrictly: false</code> 让父子联动选择。')),
  demo('fixed', l('Fixed columns and header', 'Закреплённые колонки и шапка', '固定列与表头'), l('<code>fixed</code> keeps columns at an edge; <code>scroll.x</code> and <code>scroll.y</code> make the body scroll under the header.', '<code>fixed</code> держит колонки у края; <code>scroll.x</code> и <code>scroll.y</code> прокручивают тело под шапкой.', '<code>fixed</code> 将列固定在边缘；<code>scroll.x</code> 与 <code>scroll.y</code> 让表体在表头下滚动。')),
  demo('sticky', l('Header sticking to the page', 'Шапка прилипает к странице', '吸顶表头'), l('<code>sticky</code> keeps the header at the top of the page while the table is in view.', '<code>sticky</code> держит шапку у верха страницы, пока таблица видна.', '<code>sticky</code> 让表头在表格可见时固定在页面顶部。')),
  demo('ellipsis', l('Ellipsis', 'Многоточие', '省略'), l('<code>ellipsis</code> cuts a cell to one line and keeps the text as a title.', '<code>ellipsis</code> обрезает ячейку до одной строки и сохраняет текст в подсказке.', '<code>ellipsis</code> 将单元格截为一行，并以 title 保留完整文本。'), false),
  demo('colspan', l('Merged cells', 'Объединённые ячейки', '合并单元格'), l('<code>onCell</code> returns <code>colSpan</code> and <code>rowSpan</code>; a header spans with <code>colSpan</code>.', '<code>onCell</code> возвращает <code>colSpan</code> и <code>rowSpan</code>; заголовок объединяется через <code>colSpan</code>.', '<code>onCell</code> 返回 <code>colSpan</code> 和 <code>rowSpan</code>；表头用 <code>colSpan</code> 合并。'), false),
  demo('editable-cells', l('Editable cells', 'Редактируемые ячейки', '可编辑单元格'), l('A <code>render</code> snippet turns a cell into Input on a click; Enter or leaving the field saves, Escape cancels. Rows are added and deleted by changing <code>dataSource</code>; Delete asks first with Popconfirm.', 'Сниппет <code>render</code> по клику превращает ячейку в Input; Enter или уход из поля сохраняет, Escape отменяет. Строки добавляются и удаляются изменением <code>dataSource</code>; Delete сначала спрашивает через Popconfirm.', '<code>render</code> snippet 在点击时把单元格变为 Input；按 Enter 或离开输入框即保存，Esc 取消。通过修改 <code>dataSource</code> 增删行；Delete 会先用 Popconfirm 确认。')),
  demo('editable-rows', l('Editable rows', 'Редактируемые строки', '可编辑行'), l('Edit opens all the cells of a row at once; Save checks the values first; Cancel and Escape ask with Popconfirm before the changes are dropped. One row is edited at a time, and turning the page cancels it.', 'Edit открывает все ячейки строки сразу; Save сначала проверяет значения; Cancel и Escape спрашивают через Popconfirm, прежде чем отбросить изменения. Редактируется одна строка за раз, переход на другую страницу отменяет правку.', '点击 Edit 同时编辑整行；Save 会先校验各值；Cancel 与 Esc 会在放弃修改前用 Popconfirm 确认。一次只编辑一行，翻页会取消编辑。')),
  demo('summary', l('Summary', 'Итоги', '总结栏'), l('<code>summary</code> adds rows at the end with <code>TableSummaryRow</code> and <code>TableSummaryCell</code>.', '<code>summary</code> добавляет строки в конце через <code>TableSummaryRow</code> и <code>TableSummaryCell</code>.', '<code>summary</code> 使用 <code>TableSummaryRow</code> 和 <code>TableSummaryCell</code> 在末尾添加汇总行。'), false),
  demo('virtual', l('Virtual list', 'Виртуальный список', '虚拟列表'), l('<code>virtual</code> with a numeric <code>scroll.y</code> keeps only the rows in view in the page. Its columns have fixed widths: give <code>scroll.x</code> so that a narrow screen scrolls instead of squeezing a column.', '<code>virtual</code> с числовым <code>scroll.y</code> держит в странице только видимые строки. Ширины колонок здесь фиксированы: задайте <code>scroll.x</code>, чтобы на узком экране таблица прокручивалась, а не сжимала колонку.', '<code>virtual</code> 搭配数值型 <code>scroll.y</code> 时只渲染可见行。其列宽固定：请设置 <code>scroll.x</code>，让窄屏时表格滚动而不是挤压某一列。')),
  demo('resizable', l('Resizable columns', 'Изменяемая ширина', '可调整列宽'), l('<code>resizable</code> adds a handle; <code>onresizecolumn</code> reports the width.', '<code>resizable</code> добавляет ручку; <code>onresizecolumn</code> сообщает ширину.', '<code>resizable</code> 增加拖动手柄；<code>onresizecolumn</code> 返回新宽度。')),
  demo('responsive', l('Responsive columns', 'Адаптивные колонки', '响应式列'), l('<code>responsive</code> shows a column only from a breakpoint on; narrow the window to see it.', '<code>responsive</code> показывает колонку только с нужной ширины; сузьте окно.', '<code>responsive</code> 仅在指定断点及以上显示列，可缩小窗口查看。'), false),
  demo('pagination', l('Pages', 'Страницы', '分页'), l('<code>pagination.placement</code> puts Pagination above, below or both.', '<code>pagination.placement</code> ставит Pagination сверху, снизу или в обоих местах.', '<code>pagination.placement</code> 将分页放在上方、下方或两处。')),
  demo('own-search', l('Own search above the table', 'Свой поиск над таблицей', '表格上方的自定义搜索'), l('Filters of the table go back to page 1 by themselves. A search of your own only gives the table other records, and the table keeps the page: hold <code>pagination.current</code> and set it to 1 when the search changes.', 'Встроенные фильтры таблицы сами возвращают на первую страницу. Свой поиск лишь передаёт таблице другие записи, и она остаётся на прежней странице: храните <code>pagination.current</code> у себя и ставьте 1, когда меняется поиск.', '表格自带的筛选会自动回到第 1 页。自定义搜索只是传入另一批数据，表格会停留在原页：请自行保存 <code>pagination.current</code>，并在搜索变化时设为 1。')),
  demo('empty', l('Empty and loading', 'Пусто и загрузка', '空状态与加载'), l('No data shows Empty; <code>locale.emptyText</code> replaces it; <code>loading</code> covers the table with Spin.', 'Без данных показывается Empty; <code>locale.emptyText</code> заменяет его; <code>loading</code> накрывает таблицу Spin.', '无数据时显示 Empty；<code>locale.emptyText</code> 可替换；<code>loading</code> 用 Spin 遮罩表格。')),
  demo('semantic', l('Classes and styles of the parts', 'Классы и стили частей', '语义化样式'), l('<code>classNames</code> and <code>styles</code> reach the title, header cells, body cells and the others.', '<code>classNames</code> и <code>styles</code> доходят до заголовка, ячеек шапки, ячеек тела и других частей.', '<code>classNames</code> 与 <code>styles</code> 作用于标题、表头单元格、表体单元格等部分。'), false)
];

const row = (name: string, type: string, def: string, en: string, ru: string, zh: string): ApiRow => ({ name, type, default: def, description: l(en, ru, zh) });

export const apiRows: ApiRow[] = [
  row('dataSource', 'readonly T[]', '[]', 'The records. <code>null</code> is as none.', 'Записи. <code>null</code> — как пустой список.', '数据记录。<code>null</code> 视为空列表。'),
  row('columns', 'TableColumnsType<T>', '—', 'The columns, groups and the markers <code>SELECTION_COLUMN</code>, <code>EXPAND_COLUMN</code>. Without it, the <code>TableColumn</code> markup.', 'Колонки, группы и метки <code>SELECTION_COLUMN</code>, <code>EXPAND_COLUMN</code>. Без него — разметка <code>TableColumn</code>.', '列、列分组及标记 <code>SELECTION_COLUMN</code>、<code>EXPAND_COLUMN</code>。未设置时使用 <code>TableColumn</code> 标签。'),
  row('rowKey', 'string | (record, index) => string | number', "'key'", 'The key of a record; <code>index</code> is its place in <code>dataSource</code>. A missing or repeated key warns while developing.', 'Ключ записи; <code>index</code> — её место в <code>dataSource</code>. Отсутствующий или повторный ключ даёт предупреждение при разработке.', '记录的 key；<code>index</code> 为其在 <code>dataSource</code> 中的位置。缺失或重复时在开发环境警告。'),
  row('size', "'large' | 'medium' | 'middle' | 'small'", "'large'", 'The padding of the cells. <code>middle</code> is accepted for <code>medium</code>.', 'Отступы ячеек. <code>middle</code> принимается как <code>medium</code>.', '单元格内边距。<code>middle</code> 等同 <code>medium</code>。'),
  row('bordered', 'boolean', 'false', 'Lines around every cell.', 'Линии вокруг каждой ячейки.', '显示所有单元格边框。'),
  row('showHeader', 'boolean', 'true', 'Draws the header.', 'Рисовать шапку.', '是否显示表头。'),
  row('loading', 'boolean | SpinProps', 'false', 'A Spin over the table; the table is <code>aria-busy</code>.', 'Spin поверх таблицы; таблица получает <code>aria-busy</code>.', '在表格上显示 Spin，表格带 <code>aria-busy</code>。'),
  row('error', 'string | Snippet', '—', 'Ours, not in Ant Design: a failure shown in place of the rows, as an alert; Pagination is hidden. A snippet draws it your way, with a button of your own that loads again. An empty string is none.', 'Наше, в Ant Design нет: ошибка вместо строк, как alert; Pagination скрыта. Сниппет рисует её по-вашему, со своей кнопкой, которая загружает заново. Пустая строка — нет ошибки.', '本库新增，Ant Design 没有：在行的位置以 alert 显示错误，并隐藏分页。snippet 可自定义其样式，并放入自己的重新加载按钮。空字符串表示无错误。'),
  row('title', 'string | Snippet<[readonly T[]]>', '—', 'Above the table; gets the records of the page and names the table.', 'Над таблицей; получает записи страницы и даёт таблице имя.', '表格上方内容，接收当前页数据并作为表格名称。'),
  row('footer', 'string | Snippet<[readonly T[]]>', '—', 'Below the table.', 'Под таблицей.', '表格下方内容。'),
  row('summary', 'Snippet<[readonly T[]]>', '—', 'Rows at the end: <code>TableSummary</code>, <code>TableSummaryRow</code>, <code>TableSummaryCell</code>.', 'Строки в конце: <code>TableSummary</code>, <code>TableSummaryRow</code>, <code>TableSummaryCell</code>.', '末尾的汇总行：<code>TableSummary</code>、<code>TableSummaryRow</code>、<code>TableSummaryCell</code>。'),
  row('pagination', 'false | TablePaginationConfig', '—', 'The props of Pagination and <code>placement</code> (below); <code>false</code>: one page. <code>total</code> counts when it is larger than the data: then the data is the page a server gave.', 'Пропсы Pagination и <code>placement</code> (ниже); <code>false</code> — одна страница. <code>total</code> учитывается, когда он больше числа записей: тогда данные — страница, которую дал сервер.', 'Pagination 的属性与 <code>placement</code>（见下）；<code>false</code> 表示不分页。<code>total</code> 大于数据条数时才生效：此时数据即服务端返回的当前页。'),
  row('rowSelection', 'TableRowSelection<T>', '—', 'Selection of rows (below).', 'Выбор строк (ниже).', '行选择配置（见下）。'),
  row('expandable', 'TableExpandable<T>', '—', 'Expanded rows and tree data (below).', 'Раскрытие строк и данные деревом (ниже).', '展开行与树形数据配置（见下）。'),
  row('scroll', '{ x?, y?, scrollToFirstRowOnChange? }', '—', '<code>y</code>: the greatest height of the body, the header stays; <code>x</code>: the width of the scroll area.', '<code>y</code> — наибольшая высота тела, шапка остаётся; <code>x</code> — ширина области прокрутки.', '<code>y</code>：表体最大高度，表头保持可见；<code>x</code>：滚动区域宽度。'),
  row('sticky', 'boolean | { offsetHeader?, offsetScroll?, container? }', 'false', 'The header sticks to the top of the page, or of the box that scrolls. A table wider than its place scrolls by itself, and a bar sticks to the bottom; with a fixed summary give <code>scroll.x</code>.', 'Шапка прилипает к верху страницы или блока, который прокручивается. Таблица шире своего места прокручивается сама, а к низу прилипает полоса прокрутки; с закреплённым итогом задайте <code>scroll.x</code>.', '表头吸附在页面或滚动容器的顶部。表格宽于所在区域时自身横向滚动，滚动条吸附底部；若有固定总结栏，请设置 <code>scroll.x</code>。'),
  row('tableLayout', "'auto' | 'fixed'", '—', 'The CSS <code>table-layout</code>; <code>fixed</code> by default with fixed columns, a fixed header or an ellipsis.', 'CSS <code>table-layout</code>; по умолчанию <code>fixed</code> при закреплённых колонках, шапке или многоточии.', 'CSS <code>table-layout</code>；存在固定列、固定表头或省略时默认 <code>fixed</code>。'),
  row('sortDirections', "('ascend' | 'descend')[]", "['ascend', 'descend']", 'The order of the clicks; after the last one, unsorted.', 'Порядок по кликам; после последнего — без сортировки.', '点击排序的顺序，最后一次后取消排序。'),
  row('showSorterTooltip', 'boolean | TooltipProps & { target? }', "{ target: 'full-header' }", 'A Tooltip with the next order.', 'Подсказка Tooltip со следующим порядком.', '用 Tooltip 提示下一种排序。'),
  row('rowClassName', 'string | (record, index, indent) => string', '—', 'A class on the rows.', 'Класс строк.', '行的类名。'),
  row('rowHoverable', 'boolean', 'true', 'Rows light up under the pointer.', 'Строки подсвечиваются под указателем.', '鼠标悬停时高亮行。'),
  row('onRow', '(record, index) => attributes', '—', 'Attributes and handlers of a row (<code>onclick</code>, …).', 'Атрибуты и обработчики строки (<code>onclick</code> и др.).', '行的属性与事件（<code>onclick</code> 等）。'),
  row('onHeaderRow', '(columns, index) => attributes', '—', 'Attributes of a header row.', 'Атрибуты строки шапки.', '表头行的属性。'),
  row('column', 'Partial<TableColumnType<T>>', '—', 'Props every column gets unless it sets them.', 'Пропсы, которые получает каждая колонка, если не задала свои.', '所有列共享的属性，列自身设置优先。'),
  row('components', 'TableComponents', '—', 'Svelte components instead of the table, header and body parts, and <code>ExpandIcon</code>. A part passes the attributes it gets to its element.', 'Компоненты Svelte вместо частей таблицы, шапки и тела, и <code>ExpandIcon</code>. Часть передаёт полученные атрибуты своему элементу.', '用 Svelte 组件替换表格、表头、表体部分以及 <code>ExpandIcon</code>。组件需将收到的属性传给自己的元素。'),
  row('container', 'HTMLElement | (anchor) => HTMLElement', '—', 'Where the filter panels and the selection menu go (React <code>getPopupContainer</code>).', 'Куда переносятся панели фильтров и меню выбора (в React <code>getPopupContainer</code>).', '筛选面板和选择菜单的挂载位置（React 中的 <code>getPopupContainer</code>）。'),
  row('locale', 'Partial<TableLocale>', '—', 'The texts (below).', 'Тексты (ниже).', '文案（见下）。'),
  row('virtual', 'boolean', 'false', 'With a numeric <code>scroll.y</code>, only the rows near the view are in the page. <code>virtual</code> of ConfigProvider does not change it.', 'С числовым <code>scroll.y</code> в странице только строки рядом с видимой областью. <code>virtual</code> у ConfigProvider на это не влияет.', '配合数值 <code>scroll.y</code> 只渲染可视区域附近的行。不受 ConfigProvider 的 <code>virtual</code> 影响。'),
  row('bodyCell', 'Snippet<[TableCellInfo<T>]>', '—', 'Draws every body cell whose column has neither <code>render</code> nor <code>customRender</code> (Vue).', 'Рисует все ячейки тела, у колонок которых нет ни <code>render</code>, ни <code>customRender</code> (как во Vue).', '绘制所有既未设置 <code>render</code> 也未设置 <code>customRender</code> 的列的单元格（同 Vue）。'),
  row('headerCell', 'Snippet<[TableHeaderCellInfo<T>]>', '—', 'Draws every header title that is text (Vue).', 'Рисует все текстовые заголовки колонок (как во Vue).', '绘制所有文本表头（同 Vue）。'),
  row('children', 'Snippet', '—', 'The <code>TableColumn</code> and <code>TableColumnGroup</code> markup.', 'Разметка <code>TableColumn</code> и <code>TableColumnGroup</code>.', '<code>TableColumn</code> 与 <code>TableColumnGroup</code> 标签。'),
  row('classNames', 'TableClassNames', '—', 'Classes of the parts: <code>root</code>, <code>section</code>, <code>title</code>, <code>footer</code>, <code>content</code>, <code>header</code>, <code>body</code>, <code>pagination</code>.', 'Классы частей: <code>root</code>, <code>section</code>, <code>title</code>, <code>footer</code>, <code>content</code>, <code>header</code>, <code>body</code>, <code>pagination</code>.', '各部分类名：<code>root</code>、<code>section</code>、<code>title</code>、<code>footer</code>、<code>content</code>、<code>header</code>、<code>body</code>、<code>pagination</code>。'),
  row('styles', 'TableStyles', '—', 'Inline styles of the same parts.', 'Встроенные стили тех же частей.', '相同部分的内联样式。'),
  row('class', 'string', '—', 'A class of the root.', 'Класс корня.', '根元素类名。'),
  row('style', 'string', '—', 'A style of the root.', 'Стиль корня.', '根元素样式。'),
  row('onchange', '(pagination, filters, sorter, { currentDataSource, action }) => void', '—', 'After a change of page, sort or filter by the user.', 'После того как пользователь сменил страницу, сортировку или фильтр.', '用户翻页、排序或筛选后调用。'),
  row('onscroll', '(event) => void', '—', 'The body scrolls.', 'Тело прокручивается.', '表体滚动时调用。'),
  row('onresizecolumn', '(width, column) => void', '—', 'The user changed the width of a column.', 'Пользователь изменил ширину колонки.', '用户调整列宽后调用。'),
  row('native attributes', 'HTMLAttributes', '—', 'Go to the root; <code>aria-*</code> go to the <code>&lt;table&gt;</code>.', 'Идут на корень; <code>aria-*</code> — на <code>&lt;table&gt;</code>.', '传给根元素；<code>aria-*</code> 传给 <code>&lt;table&gt;</code>。')
];

export const columnRows: ApiRow[] = [
  row('key', 'string | number', '—', 'Unique among the columns; <code>dataIndex</code> stands in for it.', 'Уникален среди колонок; его заменяет <code>dataIndex</code>.', '列的唯一标识，可由 <code>dataIndex</code> 代替。'),
  row('title', 'string | number | Snippet<[TableTitleInfo<T>]>', '—', 'The header; a snippet gets the sort columns and the filters.', 'Заголовок; сниппет получает колонки сортировки и фильтры.', '列标题；snippet 会收到排序列和筛选信息。'),
  row('align', "'left' | 'right' | 'center'", "'left'", 'The alignment of the cells.', 'Выравнивание ячеек.', '单元格对齐方式。'),
  row('class', 'string', '—', 'A class on the cells.', 'Класс ячеек.', '单元格类名。'),
  row('fixed', "boolean | 'start' | 'end' | 'left' | 'right'", '—', 'Keeps the column at an edge. Fixed columns that would take more than half of the width of the table (a phone) scroll with the others.', 'Закрепляет колонку у края. Закреплённые колонки, которые заняли бы больше половины ширины таблицы (телефон), прокручиваются вместе с остальными.', '将列固定在边缘。若固定列会占据表格一半以上的宽度（手机），则与其他列一起滚动。'),
  row('onHeaderCell', '(column) => attributes', '—', 'Attributes of the header cell, <code>colSpan</code> and <code>rowSpan</code> included.', 'Атрибуты ячейки шапки, включая <code>colSpan</code> и <code>rowSpan</code>.', '表头单元格属性，包括 <code>colSpan</code> 与 <code>rowSpan</code>。'),
  row('responsive', 'Breakpoint[]', '—', 'Shown only at these breakpoints.', 'Показывается только на этих точках ширины.', '仅在这些断点显示。'),
  row('hidden', 'boolean', 'false', 'Not drawn; its sort and filter still work.', 'Не рисуется; её сортировка и фильтр продолжают работать.', '不渲染，但排序与筛选仍生效。'),
  row('dataIndex', 'string | number | (string | number)[]', '—', 'The field of the record; an array is a path.', 'Поле записи; массив — путь.', '记录字段，数组表示路径。'),
  row('render', 'Snippet<[TableCellInfo<T>]>', '—', 'Draws the cell; gets <code>value</code>, <code>record</code>, <code>index</code>, <code>column</code>.', 'Рисует ячейку; получает <code>value</code>, <code>record</code>, <code>index</code>, <code>column</code>.', '绘制单元格，接收 <code>value</code>、<code>record</code>、<code>index</code>、<code>column</code>。'),
  row('customRender', '(info) => string | number | null | undefined', '—', 'The text of the cell from a function.', 'Текст ячейки из функции.', '用函数返回单元格文本。'),
  row('width', 'number | string', '—', 'The width.', 'Ширина.', '列宽。'),
  row('minWidth', 'number', '—', 'The least width; 50 px for resizing when not set.', 'Наименьшая ширина; для изменения ширины по умолчанию 50 px.', '最小宽度；调整列宽时默认 50 px。'),
  row('maxWidth', 'number', '—', 'The greatest width a user can resize to.', 'Наибольшая ширина при изменении пользователем.', '用户可调整到的最大宽度。'),
  row('resizable', 'boolean', 'false', 'A handle at the end of the header changes the width. A narrow screen squeezes the columns, a saved width too; <code>scroll.x</code> keeps their widths.', 'Ручка в конце заголовка меняет ширину. Узкий экран сжимает колонки, и сохранённую ширину тоже; <code>scroll.x</code> сохраняет их ширину.', '表头末尾的手柄可调整列宽。窄屏会压缩各列，已保存的宽度也不例外；设置 <code>scroll.x</code> 可保持列宽。'),
  row('rowScope', "'row' | 'rowgroup'", '—', 'The cells are row headers.', 'Ячейки — заголовки строк.', '单元格作为行标题。'),
  row('colSpan', 'number', '—', 'How many columns the header spans; 0 removes it.', 'Сколько колонок объединяет заголовок; 0 убирает его.', '表头横跨列数，0 表示不渲染。'),
  row('ellipsis', 'boolean | { showTitle? }', 'false', 'One line with "…"; the text as a title.', 'Одна строка с «…»; текст в подсказке.', '单行省略，完整文本作为 title。'),
  row('onCell', '(record, index) => attributes', '—', 'Attributes of a cell, <code>colSpan</code> and <code>rowSpan</code> included.', 'Атрибуты ячейки, включая <code>colSpan</code> и <code>rowSpan</code>.', '单元格属性，包括 <code>colSpan</code> 与 <code>rowSpan</code>。'),
  row('sorter', 'boolean | (a, b, order) => number | { compare?, multiple? }', '—', 'A comparison sorts here; <code>true</code> only reports.', 'Функция сравнения сортирует здесь; <code>true</code> только сообщает.', '比较函数在本地排序；<code>true</code> 仅触发回调。'),
  row('sortOrder', "'ascend' | 'descend' | null", '—', 'The order: the starting one, followed when it changes.', 'Порядок: начальный, таблица следует за его изменениями.', '排序状态：初始值，变化时跟随。'),
  row('defaultSortOrder', "'ascend' | 'descend' | null", '—', 'The starting order only.', 'Только начальный порядок.', '仅初始排序。'),
  row('sortDirections', "('ascend' | 'descend')[]", '—', 'The order of the clicks of this column.', 'Порядок кликов этой колонки.', '本列的排序顺序。'),
  row('sortIcon', 'Snippet<[{ sortOrder }]>', '—', 'Draws the sort mark.', 'Рисует значок сортировки.', '自定义排序图标。'),
  row('showSorterTooltip', 'boolean | TooltipProps & { target? }', '—', 'The hint of this column.', 'Подсказка этой колонки.', '本列的排序提示。'),
  row('filters', '{ text, value, children? }[]', '—', 'The values of the filter.', 'Значения фильтра.', '筛选项。'),
  row('onFilter', '(value, record) => boolean', '—', 'Whether a record stays for a value.', 'Остаётся ли запись для значения.', '判断记录是否保留。'),
  row('filterMultiple', 'boolean', 'true', '<code>false</code>: one value.', '<code>false</code> — одно значение.', '<code>false</code> 时单选。'),
  row('filterMode', "'menu' | 'tree'", "'menu'", 'A menu or a tree of values.', 'Меню или дерево значений.', '菜单或树形筛选。'),
  row('filterSearch', 'boolean | (input, item) => boolean', 'false', 'A search field in the panel. While a search is on, a choice ("Select all items" of a tree too) touches only what it shows.', 'Поиск в панели. Пока он включён, выбор (и «Выбрать всё» у дерева) касается только найденного.', '筛选面板中的搜索框。搜索时，选择操作（包括树形筛选的“全选”）只影响搜索结果。'),
  row('filteredValue', 'TableFilterKey[] | null', '—', 'The applied values: the starting ones, followed.', 'Применённые значения: начальные, таблица следует за ними.', '已应用的筛选值：初始值并跟随变化。'),
  row('defaultFilteredValue', 'TableFilterKey[] | null', '—', 'The starting values only.', 'Только начальные значения.', '仅初始筛选值。'),
  row('filtered', 'boolean', 'false', 'Shows the icon active (for an own panel).', 'Показывает значок активным (для своей панели).', '强制显示为已筛选（用于自定义面板）。'),
  row('filterResetToDefaultFilteredValue', 'boolean', 'false', 'Reset goes back to <code>defaultFilteredValue</code>.', 'Reset возвращает к <code>defaultFilteredValue</code>.', '重置时恢复为 <code>defaultFilteredValue</code>。'),
  row('filterOnClose', 'boolean', 'true', 'Closing the panel applies what is chosen.', 'Закрытие панели применяет выбранное.', '关闭面板时应用所选值。'),
  row('filterIcon', 'Snippet<[{ filtered }]>', '—', 'Draws the funnel.', 'Рисует воронку.', '自定义筛选图标。'),
  row('filterDropdown', 'Snippet<[TableFilterDropdownProps<T>]>', '—', 'A panel of your own.', 'Своя панель.', '自定义筛选面板。'),
  row('filterDropdownProps', 'Partial<DropdownProps>', '—', 'Props of the Dropdown of the panel.', 'Пропсы Dropdown панели.', '筛选面板 Dropdown 的属性。')
];

export const selectionRows: ApiRow[] = [
  row('type', "'checkbox' | 'radio'", "'checkbox'", 'Several rows or one.', 'Несколько строк или одна.', '多选或单选。'),
  row('selectedRowKeys', 'TableKey[]', '—', 'The selected keys: the starting ones, followed. To refuse a choice, give a new array with the old keys.', 'Выбранные ключи: начальные, таблица следует за ними. Чтобы отказать в выборе, передайте новый массив с прежними ключами.', '选中的 key：初始值并跟随变化。如需拒绝选择，请传入包含原有 key 的新数组。'),
  row('defaultSelectedRowKeys', 'TableKey[]', '[]', 'The starting keys only.', 'Только начальные ключи.', '仅初始选中。'),
  row('onchange', "(keys, rows, { type }) => void", '—', 'The selection changed.', 'Выбор изменился.', '选中项变化时调用。'),
  row('onselect', '(record, selected, rows, event) => void', '—', 'One row changed by the user.', 'Пользователь изменил одну строку.', '用户切换某一行时调用。'),
  row('getCheckboxProps', '(record) => TableSelectionBoxProps', '—', 'Props of a box: <code>disabled</code>, <code>aria-label</code>, …', 'Пропсы флажка: <code>disabled</code>, <code>aria-label</code> и др.', '复选框属性：<code>disabled</code>、<code>aria-label</code> 等。'),
  row('getTitleCheckboxProps', '() => TableSelectionBoxProps', '—', 'Props of the header box.', 'Пропсы флажка шапки.', '表头复选框属性。'),
  row('selections', 'boolean | TableSelectionItem[]', '—', 'A menu beside the header box; <code>true</code>: the three built-in choices.', 'Меню рядом с флажком шапки; <code>true</code> — три встроенных варианта.', '表头复选框旁的菜单；<code>true</code> 为三个内置选项。'),
  row('hideSelectAll', 'boolean', 'false', 'No header box.', 'Без флажка в шапке.', '隐藏表头全选框。'),
  row('checkStrictly', 'boolean', 'true', '<code>false</code>: parents and children together. Under a filter, only the records in sight.', '<code>false</code> — родители и дети вместе. При фильтре — только видимые записи.', '<code>false</code> 时父子联动；筛选时只影响可见的记录。'),
  row('preserveSelectedRowKeys', 'boolean', 'false', 'Keep keys of records that are gone.', 'Хранить ключи исчезнувших записей.', '保留已不在数据中的 key。'),
  row('columnTitle', 'string | Snippet<[{ origin }]>', '—', 'The header of the column.', 'Заголовок колонки.', '选择列标题。'),
  row('columnWidth', 'number | string', '32px', 'The width of the column; 50 px by default with the menu of <code>selections</code>.', 'Ширина колонки; по умолчанию 50 px, если есть меню <code>selections</code>.', '选择列宽度；带 <code>selections</code> 菜单时默认 50 px。'),
  row('fixed', "boolean | 'start' | 'left'", '—', 'Keeps the column at the start.', 'Закрепляет колонку в начале.', '固定在起始边。'),
  row('align', "'left' | 'right' | 'center'", "'center'", 'The alignment.', 'Выравнивание.', '对齐方式。'),
  row('renderCell', 'Snippet<[TableSelectionCellInfo<T>]>', '—', 'Draws a cell; <code>origin</code> draws the box.', 'Рисует ячейку; <code>origin</code> рисует флажок.', '自定义单元格，<code>origin</code> 为原复选框。'),
  row('onCell', '(record, index) => attributes', '—', 'Attributes of a cell.', 'Атрибуты ячейки.', '单元格属性。')
];

export const expandableRows: ApiRow[] = [
  row('expandedRowRender', 'Snippet<[TableExpandInfo<T>]>', '—', 'Draws the row of details. With it the child records are not drawn.', 'Рисует строку подробностей. Вложенные записи с ним не рисуются.', '绘制展开行内容。使用后不再渲染子记录。'),
  row('expandedRowKeys', 'TableKey[]', '—', 'The open keys: the starting ones, followed.', 'Раскрытые ключи: начальные, таблица следует за ними.', '展开的 key：初始值并跟随变化。'),
  row('defaultExpandedRowKeys', 'TableKey[]', '—', 'The starting keys only.', 'Только начальные ключи.', '仅初始展开。'),
  row('defaultExpandAllRows', 'boolean', 'false', 'Open everything at the start.', 'Раскрыть всё в начале.', '初始展开全部。'),
  row('expandRowByClick', 'boolean', 'false', 'A click on the row toggles it.', 'Клик по строке раскрывает её.', '点击行展开。'),
  row('rowExpandable', '(record) => boolean', '—', 'Whether a row can open.', 'Можно ли раскрыть строку.', '行是否可展开。'),
  row('expandedRowClassName', 'string | (record, index, indent) => string', '—', 'A class of the row of details.', 'Класс строки подробностей.', '展开行类名。'),
  row('childrenColumnName', 'string', "'children'", 'The field with the child records.', 'Поле с дочерними записями.', '子记录字段名。'),
  row('indentSize', 'number', '15', 'The indent of a level, px.', 'Отступ уровня, px.', '每级缩进（px）。'),
  row('columnTitle', 'string | Snippet<[{ expandAll }]>', '—', 'The header of the expand column.', 'Заголовок колонки раскрытия.', '展开列标题。'),
  row('columnWidth', 'number | string', '48px', 'The width of the expand column.', 'Ширина колонки раскрытия.', '展开列宽度。'),
  row('fixed', "boolean | 'start' | 'end' | 'left' | 'right'", '—', 'Keeps the expand column at an edge.', 'Закрепляет колонку раскрытия у края.', '固定展开列。'),
  row('showExpandColumn', 'boolean', 'true', 'Draws the expand column.', 'Рисовать колонку раскрытия.', '是否显示展开列。'),
  row('showExpandAll', 'boolean', 'false', 'A control in the header opens every row of the page.', 'Кнопка в шапке раскрывает все строки страницы.', '表头控件一次展开本页全部行。'),
  row('forceRender', 'boolean', 'false', 'Draws the details of every row, hidden while closed.', 'Рисует подробности всех строк, скрывая закрытые.', '预先渲染所有展开内容并隐藏。'),
  row('onexpand', '(expanded, record) => void', '—', 'A row opened or closed.', 'Строка раскрылась или свернулась.', '展开或收起某行时调用。'),
  row('onexpandall', '(expanded) => void', '—', 'The expand-all control was pressed.', 'Нажата кнопка «раскрыть все».', '点击全部展开控件时调用。'),
  row('onexpandedrowschange', '(keys) => void', '—', 'The open keys changed.', 'Изменились раскрытые ключи.', '展开的 key 变化时调用。')
];

export const paginationRows: ApiRow[] = [
  row('placement', 'TablePaginationPlacement[]', "['bottomEnd']", 'Where Pagination stands: <code>topStart</code> … <code>bottomEnd</code>, or <code>none</code>.', 'Где стоит Pagination: от <code>topStart</code> до <code>bottomEnd</code> или <code>none</code>.', '分页位置：<code>topStart</code> 至 <code>bottomEnd</code>，或 <code>none</code>。'),
  row('current', 'number', '—', 'The page: the starting one, followed. The same number again refuses nothing: to refuse, take the new page, <code>await tick()</code>, then give the old one.', 'Страница: начальная, таблица следует за ней. То же число ещё раз ничего не отменяет: чтобы отказать, примите новую страницу, <code>await tick()</code>, затем верните прежнюю.', '当前页：初始值并跟随变化。再次传入相同的值不会撤销翻页：如需拒绝，先接受新页，<code>await tick()</code> 后再传回旧值。'),
  row('pageSize', 'number', '—', 'The page size: the starting one, followed.', 'Размер страницы: начальный, таблица следует за ним.', '每页条数：初始值并跟随变化。'),
  row('defaultCurrent', 'number', '1', 'The starting page only.', 'Только начальная страница.', '仅初始页。'),
  row('defaultPageSize', 'number', '10', 'The starting page size only.', 'Только начальный размер страницы.', '仅初始每页条数。')
];

/** The English texts of the table (`TABLE_LOCALE`); the page test compares them with the source. */
const LOCALE: Record<string, string> = {
  emptyText: 'No data',
  filterTitle: 'Filter menu',
  filterConfirm: 'OK',
  filterReset: 'Reset',
  filterEmptyText: 'No filters',
  filterCheckAll: 'Select all items',
  filterSearchPlaceholder: 'Search in filters',
  selectAll: 'Select current page',
  selectInvert: 'Invert current page',
  selectNone: 'Clear all data',
  selectionAll: 'Select all data',
  selectRow: 'Select row',
  selectionMenu: 'Selection menu',
  sortTitle: 'Sort',
  triggerAsc: 'Click to sort ascending',
  triggerDesc: 'Click to sort descending',
  cancelSort: 'Click to cancel sorting',
  expand: 'Expand row',
  collapse: 'Collapse row',
  expandAll: 'Expand all rows',
  collapseAll: 'Collapse all rows',
  resizeColumn: 'Resize column',
  loading: 'Loading'
};

export const localeRows: ApiRow[] = Object.entries(LOCALE).map(([name, text]) =>
  row(
    name,
    name === 'emptyText' ? 'string | Snippet' : 'string',
    `'${text}'`,
    'The English text the table shows; give your own in <code>locale</code>.',
    'Английский текст таблицы; свой задаётся в <code>locale</code>.',
    '表格默认的英文文案，可通过 <code>locale</code> 替换。'
  )
);

const method = (name: string, type: string, en: string, ru: string, zh: string): ApiRow => row(name, type, '', en, ru, zh);

export const methodRows: ApiRow[] = [
  method('scrollTo', '(options: TableScrollToOptions) => void', 'Brings a row into view by <code>index</code> or <code>key</code>: the body scrolls with <code>scroll.y</code>, the page without it. <code>top</code> sets the position of a body that scrolls (<code>scroll.y</code>).', 'Показывает строку по <code>index</code> или <code>key</code>: со <code>scroll.y</code> прокручивается тело, без него — страница. <code>top</code> задаёт позицию прокручиваемого тела (<code>scroll.y</code>).', '按 <code>index</code> 或 <code>key</code> 显示某行：设置了 <code>scroll.y</code> 时滚动表体，否则滚动页面。<code>top</code> 设置可滚动表体（<code>scroll.y</code>）的位置。'),
  method('nativeElement', '() => HTMLDivElement | undefined', 'The root element.', 'Корневой элемент.', '根元素。')
];

const key = (keys: string, en: string, ru: string, zh: string) => ({ keys, description: l(en, ru, zh) });

export const keyRows = [
  key('Tab, Shift+Tab', 'Go through the controls of the table: sort buttons, filters, resize handles, boxes, expand buttons, Pagination.', 'Переход по элементам таблицы: кнопкам сортировки, фильтрам, ручкам ширины, флажкам, кнопкам раскрытия, Pagination.', '在表格控件间切换：排序按钮、筛选、列宽手柄、复选框、展开按钮、分页。'),
  key('Enter, Space', 'On a header: sort. On a filter: open the panel. On a box: select. On an expand button: open or close.', 'На заголовке — сортировка. На фильтре — открыть панель. На флажке — выбрать. На кнопке раскрытия — раскрыть или свернуть.', '在表头上排序；在筛选按钮上打开面板；在复选框上选择；在展开按钮上展开或收起。'),
  key('↑ ↓', 'In a filter panel: move between the values.', 'В панели фильтра — переход между значениями.', '在筛选面板中切换选项。'),
  key('Escape', 'Close the filter panel and apply what is chosen (<code>filterOnClose</code>).', 'Закрыть панель фильтра и применить выбранное (<code>filterOnClose</code>).', '关闭筛选面板并应用所选（<code>filterOnClose</code>）。'),
  key('← →, Shift', 'On a resize handle: narrower or wider by 10 px, with Shift by 50 px.', 'На ручке ширины — уже или шире на 10 px, с Shift на 50 px.', '在列宽手柄上缩小或放大 10 px，按住 Shift 为 50 px。'),
  key('Home, End', 'On a resize handle: the least and the greatest width.', 'На ручке ширины — наименьшая и наибольшая ширина.', '在列宽手柄上设为最小或最大宽度。')
];

const token = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });

export const tokenRows: TokenRow[] = [
  token('--ads-table-font-size', 'var(--ads-font-size)', 'Text size.', 'Размер текста.', '文字大小。'),
  token('--ads-table-line-height', '1.5714285714285714', 'Line height (22 px of 14 px).', 'Высота строки (22 px при 14 px).', '行高（14 px 字号时为 22 px）。'),
  token('--ads-table-bg', 'var(--ads-color-bg-container)', 'Background of the table and the cells.', 'Фон таблицы и ячеек.', '表格与单元格背景。'),
  token('--ads-table-radius', 'var(--ads-radius-lg)', 'Corners of the table.', 'Скругление углов таблицы.', '表格圆角。'),
  token('--ads-table-cell-padding-block', '16px', 'Vertical padding of a large cell; 12 px below 400 px.', 'Вертикальный отступ ячейки large; уже 400 px — 12 px.', 'large 单元格纵向内边距；窄于 400 px 时 12 px。'),
  token('--ads-table-cell-padding-inline', '16px', 'Horizontal padding of a large cell; 8 px below 400 px.', 'Горизонтальный отступ ячейки large; уже 400 px — 8 px.', 'large 单元格横向内边距；窄于 400 px 时 8 px。'),
  token('--ads-table-cell-padding-block-md', '12px', 'Vertical padding of a medium cell.', 'Вертикальный отступ ячейки medium.', 'medium 单元格纵向内边距。'),
  token('--ads-table-cell-padding-inline-md', '8px', 'Horizontal padding of a medium cell.', 'Горизонтальный отступ ячейки medium.', 'medium 单元格横向内边距。'),
  token('--ads-table-cell-padding-block-sm', '8px', 'Vertical padding of a small cell.', 'Вертикальный отступ ячейки small.', 'small 单元格纵向内边距。'),
  token('--ads-table-cell-padding-inline-sm', '8px', 'Horizontal padding of a small cell.', 'Горизонтальный отступ ячейки small.', 'small 单元格横向内边距。'),
  token('--ads-table-border-color', 'var(--ads-color-border-secondary)', 'Lines between rows and of a bordered table.', 'Линии между строками и рамки.', '行分隔线与边框颜色。'),
  token('--ads-table-header-bg', '#fafafa', 'Background of the header.', 'Фон шапки.', '表头背景。'),
  token('--ads-table-header-color', 'var(--ads-color-text)', 'Text of the header.', 'Текст шапки.', '表头文字颜色。'),
  token('--ads-table-header-font-weight', '600', 'Weight of the header.', 'Насыщенность шрифта шапки.', '表头字重。'),
  token('--ads-table-header-split-color', '#f0f0f0', 'The short line between header cells.', 'Короткая линия между ячейками шапки.', '表头单元格间的分隔线。'),
  token('--ads-table-header-sort-active-bg', '#f0f0f0', 'Header of the sorted column.', 'Шапка отсортированной колонки.', '已排序列的表头背景。'),
  token('--ads-table-header-sort-hover-bg', '#f0f0f0', 'Sortable header under the pointer.', 'Сортируемая шапка под указателем.', '可排序表头悬停背景。'),
  token('--ads-table-body-sort-bg', '#fafafa', 'Cells of the sorted column.', 'Ячейки отсортированной колонки.', '已排序列的单元格背景。'),
  token('--ads-table-row-hover-bg', '#fafafa', 'A row under the pointer.', 'Строка под указателем.', '悬停行背景。'),
  token('--ads-table-row-selected-bg', '#e6f4ff', 'A selected row.', 'Выбранная строка.', '选中行背景。'),
  token('--ads-table-row-selected-hover-bg', '#bae0ff', 'A selected row under the pointer.', 'Выбранная строка под указателем.', '选中行悬停背景。'),
  token('--ads-table-expanded-row-bg', 'rgba(0, 0, 0, 0.02)', 'A row of details.', 'Строка подробностей.', '展开行背景。'),
  token('--ads-table-footer-bg', '#fafafa', 'Background of the footer.', 'Фон подвала.', '表尾背景。'),
  token('--ads-table-sorter-color', 'rgba(0, 0, 0, 0.29)', 'The sort carets and the funnel.', 'Стрелки сортировки и воронка.', '排序箭头与筛选图标颜色。'),
  token('--ads-table-sorter-size', '12px', 'Size of a sort caret.', 'Размер стрелки сортировки.', '排序箭头大小。'),
  token('--ads-table-filter-icon-size', '12px', 'Size of the funnel.', 'Размер воронки.', '筛选图标大小。'),
  token('--ads-table-filter-hover-bg', 'rgba(0, 0, 0, 0.06)', 'The funnel under the pointer.', 'Воронка под указателем.', '筛选图标悬停背景。'),
  token('--ads-table-fixed-shadow', 'rgba(5, 5, 5, 0.06)', 'The shadow beside fixed columns.', 'Тень у закреплённых колонок.', '固定列阴影。'),
  token('--ads-table-selection-width', '32px', 'Width of the selection column.', 'Ширина колонки выбора.', '选择列宽度。'),
  token('--ads-table-selection-extra-width', '18px', 'What the selection menu adds to it.', 'Сколько добавляет меню выбора.', '选择菜单增加的宽度。'),
  token('--ads-table-selection-padding-inline', '8px', 'Horizontal padding of the selection column.', 'Горизонтальный отступ колонки выбора.', '选择列横向内边距。'),
  token('--ads-table-expand-width', '48px', 'Width of the expand column.', 'Ширина колонки раскрытия.', '展开列宽度。'),
  token('--ads-table-expand-icon-size', '17px', 'Size of the expand button.', 'Размер кнопки раскрытия.', '展开按钮尺寸。'),
  token('--ads-table-pagination-margin', '16px', 'Space above and below Pagination.', 'Отступ сверху и снизу Pagination.', '分页上下间距。'),
  token('--ads-table-filter-min-width', '120px', 'Least width of a filter panel.', 'Наименьшая ширина панели фильтра.', '筛选面板最小宽度。')
];
