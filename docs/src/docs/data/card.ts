// Data of the Card page. The API, semantic parts and token tables are checked against the source by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });

export const demos: DemoMeta[] = [
  { slug: 'basic', title: l('Basic', 'Базовый пример', '基本用法'), description: l('A title, a link in the corner and the content, in two sizes.', 'Заголовок, ссылка в углу и содержимое, в двух размерах.', '标题、右上角链接与内容，共两种尺寸。') },
  { slug: 'simple', title: l('Only content', 'Только содержимое', '仅内容'), description: l('A card without a header.', 'Карточка без шапки.', '没有标题栏的卡片。') },
  { slug: 'variant', title: l('No border', 'Без рамки', '无边框'), description: l('<code>variant="borderless"</code> has a light shadow in place of the border, for a gray page.', 'У <code>variant="borderless"</code> вместо рамки лёгкая тень: для серой страницы.', '<code>variant="borderless"</code> 以浅阴影代替边框，适用于灰色背景。') },
  { slug: 'cover', title: l('Picture', 'Картинка', '封面'), description: l('<code>cover</code> goes from edge to edge. <code>CardMeta</code> lays out a title and a description.', '<code>cover</code> занимает всю ширину. <code>CardMeta</code> размещает заголовок и описание.', '<code>cover</code> 占满宽度。<code>CardMeta</code> 用于排列标题与描述。') },
  { slug: 'meta', title: l('Avatar and actions', 'Аватар и действия', '头像与操作'), description: l('<code>avatar</code> of <code>CardMeta</code>, and a row of buttons in <code>actions</code>. Every button without a text has a name.', '<code>avatar</code> у <code>CardMeta</code> и ряд кнопок в <code>actions</code>. У кнопок без текста есть имя.', '<code>CardMeta</code> 的 <code>avatar</code>，以及 <code>actions</code> 中的一排按钮。没有文字的按钮都有名称。') },
  { slug: 'actions', title: l('Actions from data', 'Действия из данных', '由数据生成操作'), description: l('A snippet gets the index of its entry, so one snippet draws any number of actions.', 'Сниппет получает номер своего элемента, поэтому один сниппет рисует любое число действий.', '片段会收到所在项的序号，因此一个片段即可绘制任意数量的操作。') },
  { slug: 'hoverable', title: l('The whole card is a link', 'Вся карточка — ссылка', '整张卡片可点击'), description: l('<code>hoverable</code> raises the card under a mouse. It is only a look: the link in the title covers the card.', '<code>hoverable</code> приподнимает карточку под мышью. Это только вид: ссылка в заголовке накрывает карточку целиком.', '<code>hoverable</code> 在鼠标悬停时抬起卡片，仅为外观效果：标题中的链接覆盖整张卡片。') },
  { slug: 'columns', title: l('In columns', 'В колонках', '栅格排列'), description: l('Cards of equal height: the actions stand at the bottom.', 'Карточки одной высоты: действия стоят внизу.', '等高卡片：操作始终位于底部。'), wide: true },
  { slug: 'loading', title: l('Loading', 'Загрузка', '加载中'), description: l('<code>loading</code> shows a skeleton in place of the content. The header stays.', '<code>loading</code> показывает заготовку вместо содержимого. Шапка остаётся.', '<code>loading</code> 以骨架屏代替内容，标题栏保留。') },
  { slug: 'cells', title: l('Cells', 'Ячейки', '网格卡片'), description: l('<code>CardGrid</code> cuts the card into cells. The width is yours, a third of the card by default.', '<code>CardGrid</code> делит карточку на ячейки. Ширину задаёте вы, по умолчанию треть карточки.', '<code>CardGrid</code> 将卡片划分为单元格。宽度可自定义，默认为卡片的三分之一。') },
  { slug: 'inner', title: l('Card in a card', 'Карточка в карточке', '内部卡片'), description: l('<code>type="inner"</code> is for a card inside another one.', '<code>type="inner"</code> — для карточки внутри другой.', '<code>type="inner"</code> 用于嵌套在另一张卡片中的卡片。'), wide: true },
  { slug: 'tabs', title: l('Tabs', 'Вкладки', '带标签页'), description: l('The tabs stand in the header; the page shows the content of the selected one.', 'Вкладки стоят в шапке, содержимое выбранной показывает страница.', '标签位于标题栏，选中标签的内容由页面显示。'), wide: true },
  { slug: 'tab-props', title: l('Settings of the tabs', 'Настройки вкладок', '标签页设置'), description: l('<code>tabProps</code> passes settings to the Tabs. Without a title give the tabs a name.', '<code>tabProps</code> передаёт настройки в Tabs. Без заголовка дайте вкладкам имя.', '<code>tabProps</code> 将设置传给 Tabs。没有标题时请为标签组命名。') },
  { slug: 'long', title: l('Long texts and headings', 'Длинные тексты и заголовки', '长文本与标题'), description: l('A heading in a snippet takes the look of the title.', 'Заголовок <code>h3</code> в сниппете принимает вид заголовка карточки.', '片段中的标题元素会采用卡片标题的外观。') },
  { slug: 'semantic', title: l('Parts', 'Части', '语义化样式'), description: l('<code>classNames</code> and <code>styles</code> address the parts of the card and of <code>CardMeta</code>.', '<code>classNames</code> и <code>styles</code> обращаются к частям карточки и <code>CardMeta</code>.', '<code>classNames</code> 与 <code>styles</code> 可设置卡片与 <code>CardMeta</code> 的各部分。') }
];

export const apiRows: ApiRow[] = [
  { name: 'title', description: l('The title in the header. A text stays on one line and ends with an ellipsis, a snippet is shown whole.', 'Заголовок в шапке. Текст стоит в одну строку и обрезается многоточием, сниппет виден целиком.', '标题栏中的标题。文本保持单行并以省略号截断，片段完整显示。'), type: 'string | number | Snippet', default: '—' },
  { name: 'extra', description: l('Content at the end of the header. A long one wraps.', 'Содержимое в конце шапки. Длинное переносится.', '标题栏末端的内容，过长时换行。'), type: 'string | number | Snippet', default: '—' },
  { name: 'cover', description: l('A picture from edge to edge, above the content. It is cut to the corners of the card.', 'Картинка во всю ширину над содержимым. Обрезается по углам карточки.', '内容上方占满宽度的图片，按卡片圆角裁切。'), type: 'Snippet', default: '—' },
  { name: 'actions', description: l('The row at the bottom, in cells of equal width. A snippet gets the index of its entry. Empty entries are skipped.', 'Ряд внизу, ячейки одной ширины. Сниппет получает номер своего элемента. Пустые элементы пропускаются.', '底部一排等宽的操作。片段会收到所在项的序号，空项会被跳过。'), type: '(string | number | Snippet<[index: number]> | null | undefined | false)[]', default: '—' },
  { name: 'children', description: l('The content. Without it the card has no body.', 'Содержимое. Без него у карточки нет тела.', '内容。没有内容则不渲染主体。'), type: 'Snippet', default: '—' },
  { name: 'size', description: l('The size of the header and of the paddings. <code>middle</code> and <code>default</code> are other names of <code>medium</code>. A wrong value throws outside production.', 'Размер шапки и отступов. <code>middle</code> и <code>default</code> — другие имена <code>medium</code>. Неверное значение вне production вызывает ошибку.', '标题栏与内边距的尺寸。<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。非生产环境下传入错误值会抛出异常。'), type: '\'medium\' | \'small\' | \'middle\' | \'default\'', default: '\'medium\'' },
  { name: 'type', description: l('<code>inner</code>: a card inside another card, with a gray header. A wrong value throws outside production.', '<code>inner</code>: карточка внутри другой, с серой шапкой. Неверное значение вне production вызывает ошибку.', '<code>inner</code>：嵌套在另一张卡片中，标题栏为灰色。非生产环境下传入错误值会抛出异常。'), type: '\'inner\'', default: '—' },
  { name: 'variant', description: l('A border, or a light shadow. A wrong value throws outside production.', 'Рамка или лёгкая тень. Неверное значение вне production вызывает ошибку.', '边框或浅阴影。非生产环境下传入错误值会抛出异常。'), type: '\'outlined\' | \'borderless\'', default: '\'outlined\'' },
  { name: 'hoverable', description: l('The card is raised under a mouse. Only a look: put a link or a button in the card.', 'Карточка приподнимается под мышью. Это только вид: поместите в неё ссылку или кнопку.', '鼠标悬停时抬起卡片。仅为外观效果：请在卡片中放置链接或按钮。'), type: 'boolean', default: 'false' },
  { name: 'loading', description: l('A skeleton in place of the content. The header, the picture and the actions stay.', 'Заготовка вместо содержимого. Шапка, картинка и действия остаются.', '以骨架屏代替内容，标题栏、图片与操作保留。'), type: 'boolean', default: 'false' },
  { name: 'tabList', description: l('Tabs in the header: <code>key</code>, <code>label</code>, <code>icon</code>, <code>disabled</code>, <code>closable</code>, <code>closeIcon</code>. The page shows the content of the selected one as <code>children</code>.', 'Вкладки в шапке: <code>key</code>, <code>label</code>, <code>icon</code>, <code>disabled</code>, <code>closable</code>, <code>closeIcon</code>. Содержимое выбранной страница показывает в <code>children</code>.', '标题栏中的标签：<code>key</code>、<code>label</code>、<code>icon</code>、<code>disabled</code>、<code>closable</code>、<code>closeIcon</code>。选中标签的内容由页面通过 <code>children</code> 显示。'), type: 'CardTab[]', default: '—' },
  { name: 'activeTabKey', description: l('The key of the selected tab; <code>bind:activeTabKey</code> for two-way use, a plain value is the initial one. By default the first enabled tab.', 'Ключ выбранной вкладки; <code>bind:activeTabKey</code> — двусторонняя связь, обычное значение — начальное. По умолчанию первая доступная вкладка.', '选中标签的键；<code>bind:activeTabKey</code> 用于双向绑定，普通值为初始值。默认选中第一个可用标签。'), type: 'string', default: '—' },
  { name: 'tabBarExtraContent', description: l('Content beside the tabs. It wins over the one in <code>tabProps</code>.', 'Содержимое рядом с вкладками. Сильнее того, что задано в <code>tabProps</code>.', '标签旁的附加内容，优先于 <code>tabProps</code> 中的设置。'), type: 'string | Snippet | { left?: string | Snippet; right?: string | Snippet }', default: '—' },
  { name: 'tabProps', description: l('Props of the Tabs in the header, without <code>items</code>, <code>children</code>, <code>activeKey</code> and <code>tabPlacement</code>.', 'Пропсы Tabs в шапке, кроме <code>items</code>, <code>children</code>, <code>activeKey</code> и <code>tabPlacement</code>.', '标题栏中 Tabs 的属性，不含 <code>items</code>、<code>children</code>、<code>activeKey</code> 与 <code>tabPlacement</code>。'), type: 'Omit<TabsProps, \'items\' | \'children\' | \'activeKey\' | \'tabPlacement\'>', default: '—' },
  { name: 'ontabchange', description: l('The user selected another tab.', 'Пользователь выбрал другую вкладку.', '用户选中了另一个标签。'), type: '(key: string) => void', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts.', 'Дополнительные классы для частей.', '为各部分追加的类名。'), type: 'Partial<Record<\'root\' | \'header\' | \'title\' | \'extra\' | \'cover\' | \'body\' | \'actions\', string>>', default: '—' },
  { name: 'styles', description: l('Inline styles for the same parts.', 'Инлайн-стили для тех же частей.', '这些部分的内联样式。'), type: 'Partial<Record<\'root\' | \'header\' | \'title\' | \'extra\' | \'cover\' | \'body\' | \'actions\', Record<string, string | number>>>', default: '—' },
  { name: 'class', description: l('An additional CSS class for the root.', 'Дополнительный CSS-класс корня.', '根元素附加的 CSS 类名。'), type: 'string', default: '—' },
  { name: 'style', description: l('Inline style of the root; <code>styles.root</code> is written after it.', 'Инлайн-стиль корня; <code>styles.root</code> записывается после него.', '根元素的内联样式；<code>styles.root</code> 写在其后。'), type: 'string', default: '—' },
  { name: 'native attributes', description: l('Go to the root: <code>id</code>, <code>data-*</code>, <code>aria-*</code>, handlers. The native <code>title</code> is taken by the prop.', 'Попадают в корень: <code>id</code>, <code>data-*</code>, <code>aria-*</code>, обработчики. Нативный <code>title</code> занят пропсом.', '作用于根元素：<code>id</code>、<code>data-*</code>、<code>aria-*</code>、事件处理器。原生 <code>title</code> 已被同名属性占用。'), type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

export const metaRows: ApiRow[] = [
  { name: 'avatar', description: l('A picture or an icon before the text.', 'Картинка или иконка перед текстом.', '文字前的图片或图标。'), type: 'Snippet', default: '—' },
  { name: 'title', description: l('A text stays on one line, a snippet is shown whole.', 'Текст стоит в одну строку, сниппет виден целиком.', '文本保持单行，片段完整显示。'), type: 'string | number | Snippet', default: '—' },
  { name: 'description', description: l('The gray text under the title.', 'Серый текст под заголовком.', '标题下方的灰色文字。'), type: 'string | number | Snippet', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts.', 'Дополнительные классы для частей.', '为各部分追加的类名。'), type: 'Partial<Record<\'root\' | \'avatar\' | \'section\' | \'title\' | \'description\', string>>', default: '—' },
  { name: 'styles', description: l('Inline styles for the same parts.', 'Инлайн-стили для тех же частей.', '这些部分的内联样式。'), type: 'Partial<Record<\'root\' | \'avatar\' | \'section\' | \'title\' | \'description\', Record<string, string | number>>>', default: '—' },
  { name: 'class', description: l('An additional CSS class for the root.', 'Дополнительный CSS-класс корня.', '根元素附加的 CSS 类名。'), type: 'string', default: '—' },
  { name: 'style', description: l('Inline style of the root; <code>styles.root</code> is written after it.', 'Инлайн-стиль корня; <code>styles.root</code> записывается после него.', '根元素的内联样式；<code>styles.root</code> 写在其后。'), type: 'string', default: '—' },
  { name: 'native attributes', description: l('Go to the root: <code>id</code>, <code>data-*</code>, <code>aria-*</code>, handlers. The native <code>title</code> is taken by the prop.', 'Попадают в корень: <code>id</code>, <code>data-*</code>, <code>aria-*</code>, обработчики. Нативный <code>title</code> занят пропсом.', '作用于根元素：<code>id</code>、<code>data-*</code>、<code>aria-*</code>、事件处理器。原生 <code>title</code> 已被同名属性占用。'), type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

export const gridRows: ApiRow[] = [
  { name: 'hoverable', description: l('The cell is raised under a mouse.', 'Ячейка приподнимается под мышью.', '鼠标悬停时抬起单元格。'), type: 'boolean', default: 'true' },
  { name: 'children', description: l('The content of the cell.', 'Содержимое ячейки.', '单元格内容。'), type: 'Snippet', default: '—' },
  { name: 'class', description: l('An additional CSS class.', 'Дополнительный CSS-класс.', '附加的 CSS 类名。'), type: 'string', default: '—' },
  { name: 'style', description: l('Inline style; <code>width</code> sets the width of the cell.', 'Инлайн-стиль; <code>width</code> задаёт ширину ячейки.', '内联样式；<code>width</code> 设置单元格宽度。'), type: 'string', default: '—' },
  { name: 'native attributes', description: l('Go to the cell: <code>id</code>, <code>data-*</code>, handlers.', 'Попадают в ячейку: <code>id</code>, <code>data-*</code>, обработчики.', '作用于单元格：<code>id</code>、<code>data-*</code>、事件处理器。'), type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

export const partRows: { name: string; description: L10n }[] = [
  { name: 'root', description: l('The whole card.', 'Вся карточка.', '整张卡片。') },
  { name: 'header', description: l('The header with the title, the corner and the tabs.', 'Шапка: заголовок, угол и вкладки.', '标题栏：标题、附加内容与标签。') },
  { name: 'title', description: l('The title.', 'Заголовок.', '标题。') },
  { name: 'extra', description: l('The content at the end of the header.', 'Содержимое в конце шапки.', '标题栏末端的内容。') },
  { name: 'cover', description: l('The box around the picture.', 'Блок вокруг картинки.', '图片容器。') },
  { name: 'body', description: l('The box around the content; with tabs it is their panel.', 'Блок вокруг содержимого; с вкладками это их панель.', '内容容器；有标签时即为其面板。') },
  { name: 'actions', description: l('The row of actions.', 'Ряд действий.', '操作栏。') }
];

export const metaPartRows: { name: string; description: L10n }[] = [
  { name: 'root', description: l('The whole CardMeta.', 'Весь CardMeta.', '整个 CardMeta。') },
  { name: 'avatar', description: l('The box around the avatar.', 'Блок вокруг аватара.', '头像容器。') },
  { name: 'section', description: l('The title and the description.', 'Заголовок и описание.', '标题与描述。') },
  { name: 'title', description: l('The title.', 'Заголовок.', '标题。') },
  { name: 'description', description: l('The description.', 'Описание.', '描述。') }
];

export const tokenRows: TokenRow[] = [
  { name: '--ads-card-bg', description: l('Background of the card.', 'Фон карточки.', '卡片背景。'), value: 'var(--ads-color-bg-container)' },
  { name: '--ads-card-border-color', description: l('The border and the lines.', 'Рамка и линии.', '边框与分隔线。'), value: 'var(--ads-color-border-secondary)' },
  { name: '--ads-card-radius', description: l('Corners of the card.', 'Углы карточки.', '卡片圆角。'), value: 'var(--ads-radius-lg)' },
  { name: '--ads-card-shadow', description: l('Shadow of <code>borderless</code>.', 'Тень у <code>borderless</code>.', '<code>borderless</code> 的阴影。'), value: '0 1px 2px 0 rgba(0, 0, 0, 0.05), 0 1px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px 0 rgba(0, 0, 0, 0.03)' },
  { name: '--ads-card-hover-shadow', description: l('Shadow of a raised card and cell.', 'Тень приподнятой карточки и ячейки.', '抬起时卡片与单元格的阴影。'), value: '0 1px 2px -2px rgba(0, 0, 0, 0.16), 0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09)' },
  { name: '--ads-card-hover-border-color', description: l('Border of a raised card and cell.', 'Рамка приподнятой карточки и ячейки.', '抬起时卡片与单元格的边框。'), value: 'transparent' },
  { name: '--ads-card-header-bg', description: l('Background of the header.', 'Фон шапки.', '标题栏背景。'), value: 'transparent' },
  { name: '--ads-card-header-height', description: l('Smallest height of the header.', 'Наименьшая высота шапки.', '标题栏最小高度。'), value: '56px' },
  { name: '--ads-card-header-height-sm', description: l('The same, <code>small</code>.', 'То же, <code>small</code>.', '同上，<code>small</code>。'), value: '38px' },
  { name: '--ads-card-header-font-size', description: l('Text size of the title.', 'Размер текста заголовка.', '标题文字大小。'), value: '16px' },
  { name: '--ads-card-header-font-size-sm', description: l('The same, <code>small</code>.', 'То же, <code>small</code>.', '同上，<code>small</code>。'), value: '14px' },
  { name: '--ads-card-header-padding', description: l('Side paddings of the header.', 'Боковые поля шапки.', '标题栏左右内边距。'), value: '24px' },
  { name: '--ads-card-header-padding-sm', description: l('The same, <code>small</code>.', 'То же, <code>small</code>.', '同上，<code>small</code>。'), value: '12px' },
  { name: '--ads-card-body-padding', description: l('Padding of the body and of a cell.', 'Поля тела и ячейки.', '主体与单元格的内边距。'), value: '24px' },
  { name: '--ads-card-body-padding-sm', description: l('Padding of the body, <code>small</code>.', 'Поля тела, <code>small</code>.', '主体内边距，<code>small</code>。'), value: '12px' },
  { name: '--ads-card-inner-header-bg', description: l('Background of the header of <code>inner</code>.', 'Фон шапки у <code>inner</code>.', '<code>inner</code> 的标题栏背景。'), value: 'rgba(0, 0, 0, 0.02)' },
  { name: '--ads-card-inner-body-padding', description: l('Padding of the body of <code>inner</code>.', 'Поля тела у <code>inner</code>.', '<code>inner</code> 的主体内边距。'), value: '16px 24px' },
  { name: '--ads-card-extra-color', description: l('Text at the end of the header.', 'Текст в конце шапки.', '标题栏末端文字颜色。'), value: 'var(--ads-color-text)' },
  { name: '--ads-card-actions-bg', description: l('Background of the actions.', 'Фон действий.', '操作栏背景。'), value: 'var(--ads-color-bg-container)' },
  { name: '--ads-card-actions-color', description: l('Text of an action.', 'Текст действия.', '操作文字颜色。'), value: 'var(--ads-color-text-tertiary)' },
  { name: '--ads-card-actions-color-hover', description: l('Text of an action under the pointer.', 'Текст действия под указателем.', '悬停时的操作文字颜色。'), value: 'var(--ads-color-primary-text)' },
  { name: '--ads-card-actions-item-margin', description: l('Space above and under an action.', 'Отступ над действием и под ним.', '操作项的上下间距。'), value: '12px 0' },
  { name: '--ads-card-meta-gap', description: l('From the avatar to the text.', 'От аватара до текста.', '头像与文字的间距。'), value: '16px' },
  { name: '--ads-card-meta-title-font-size', description: l('Text size of the title of CardMeta.', 'Размер заголовка CardMeta.', 'CardMeta 标题文字大小。'), value: '16px' },
  { name: '--ads-card-meta-description-color', description: l('Text of the description.', 'Текст описания.', '描述文字颜色。'), value: 'var(--ads-color-text-tertiary)' }
];
