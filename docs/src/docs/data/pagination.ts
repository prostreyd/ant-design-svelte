// Data of the Pagination page. The tables are checked against the source by tests/docs/pagination-page.test.ts.
import type { ApiRow, DemoMeta, TokenRow } from './button.ts';

const row = (name: string, type: string, defaultValue: string, en: string, ru: string, zh: string): ApiRow => ({ name, description: { en, ru, zh }, type, default: defaultValue });
const token = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: { en, ru, zh } });

export const demos: DemoMeta[] = [
  {
    slug: 'basic',
    title: { en: 'Basic', ru: 'Базовый пример', zh: '基本用法' },
    description: {
      en: 'Give it the number of items in <code>total</code> and bind <code>current</code>. The component holds no data: it gives you the page number, and you show that page of your list.',
      ru: 'Передайте число элементов в <code>total</code> и привяжите <code>current</code>. Компонент не хранит данные: он отдаёт номер страницы, а эту страницу вашего списка показываете вы.',
      zh: '在 <code>total</code> 中给出数据总数，并绑定 <code>current</code>。组件不保存数据：它给出页码，由你显示列表的那一页。'
    }
  },
  {
    slug: 'align',
    title: { en: 'Alignment', ru: 'Выравнивание', zh: '对齐方式' },
    description: {
      en: '<code>align</code> puts the row at the <code>start</code> (the default), the <code>center</code> or the <code>end</code> of its container.',
      ru: '<code>align</code> ставит ряд в начало (<code>start</code>, по умолчанию), середину (<code>center</code>) или конец (<code>end</code>) контейнера.',
      zh: '<code>align</code> 将整行置于容器的起始端（<code>start</code>，默认）、中间（<code>center</code>）或末端（<code>end</code>）。'
    },
    wide: true
  },
  {
    slug: 'more',
    title: { en: 'Many pages', ru: 'Много страниц', zh: '更多页码' },
    description: {
      en: 'From 8 pages on the list has seven places: the first and the last page, the current one with a neighbor on each side, and a jump control (an ellipsis that shows a double arrow) for what is folded. The number of places does not change, so the buttons do not move.',
      ru: 'Начиная с 8 страниц в списке семь мест: первая и последняя страницы, текущая с соседом с каждой стороны и кнопка прыжка (многоточие, на котором появляется двойная стрелка) вместо свёрнутого. Число мест не меняется, поэтому кнопки не прыгают.',
      zh: '8 页及以上时列表固定为七个位置：首页、末页、当前页及其两侧各一页，折叠部分由跳转控件（省略号，悬停时显示双箭头）代替。位置数量不变，因此按钮不会移动。'
    },
    wide: true
  },
  {
    slug: 'changer',
    title: { en: 'Page size', ru: 'Размер страницы', zh: '改变每页条数' },
    description: {
      en: 'The size changer is a <code>Select</code>. It appears by itself when <code>total</code> is above 50 (<code>totalBoundaryShowSizeChanger</code>). Choosing a size calls <code>onshowsizechange</code> with the page of before, then <code>onchange</code> with the page of after; its third argument holds the page that has the first item of the old page. An object in <code>showSizeChanger</code> is given to the <code>Select</code>.',
      ru: 'Выбор размера — это <code>Select</code>. Он появляется сам, когда <code>total</code> больше 50 (<code>totalBoundaryShowSizeChanger</code>). Выбор размера вызывает <code>onshowsizechange</code> со страницей до смены, затем <code>onchange</code> со страницей после смены; третий аргумент <code>onchange</code> содержит страницу с первым элементом прежней страницы. Объект в <code>showSizeChanger</code> передаётся в этот <code>Select</code>.',
      zh: '每页条数选择器是一个 <code>Select</code>。当 <code>total</code> 大于 50（<code>totalBoundaryShowSizeChanger</code>）时自动出现。选择条数后先调用 <code>onshowsizechange</code>（参数为切换前的页码），再调用 <code>onchange</code>（参数为切换后的页码），其第三个参数给出包含原页第一条数据的页码。<code>showSizeChanger</code> 传入对象时会交给该 <code>Select</code>。'
    },
    wide: true
  },
  {
    slug: 'jumper',
    title: { en: 'Quick jumper', ru: 'Быстрый переход', zh: '快速跳转' },
    description: {
      en: '<code>showQuickJumper</code> adds a field for a page number; it takes digits only. Enter applies it, and so does leaving the field. With <code>goButton</code> it applies on Enter and on the button instead. A number past the range goes to the first or the last page and calls <code>onchange</code> even if that page is already shown.',
      ru: '<code>showQuickJumper</code> добавляет поле для номера страницы; оно принимает только цифры. Переход происходит по Enter и при уходе из поля. С <code>goButton</code> — по Enter и по кнопке. Номер за пределами диапазона ведёт на первую или последнюю страницу и вызывает <code>onchange</code>, даже если она уже открыта.',
      zh: '<code>showQuickJumper</code> 增加一个页码输入框，只接受数字。按 Enter 或离开输入框时跳转。设置 <code>goButton</code> 后改为按 Enter 或点击按钮时跳转。超出范围的页码会跳到首页或末页，即使该页已经显示，也会调用 <code>onchange</code>。'
    },
    wide: true
  },
  {
    slug: 'size',
    title: { en: 'Sizes and disabled', ru: 'Размеры и отключение', zh: '尺寸与禁用' },
    description: {
      en: '<code>size</code> is <code>small</code>, <code>medium</code> (the default) or <code>large</code>; <code>middle</code> and <code>default</code> are aliases of <code>medium</code>. <code>disabled</code> turns off every control.',
      ru: '<code>size</code> — <code>small</code>, <code>medium</code> (по умолчанию) или <code>large</code>; <code>middle</code> и <code>default</code> — синонимы <code>medium</code>. <code>disabled</code> отключает все элементы.',
      zh: '<code>size</code> 可为 <code>small</code>、<code>medium</code>（默认）或 <code>large</code>；<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。<code>disabled</code> 禁用所有控件。'
    },
    wide: true
  },
  {
    slug: 'responsive',
    title: { en: 'Responsive and narrow windows', ru: 'Адаптивность и узкие окна', zh: '响应式与窄屏' },
    description: {
      en: 'With <code>responsive</code> and no <code>size</code>, it is small on a window narrower than 576 px. Whatever the props, at 992 px and below the pages next to the jump controls are not shown, and at 576 px and below neither are the size changer and the quick jumper. What still does not fit goes to a second line; below 400 px the controls are closer together and smaller, and a total takes a line of its own.',
      ru: 'С <code>responsive</code> и без <code>size</code> компонент становится маленьким в окне уже 576 px. Независимо от пропсов при ширине 992 px и меньше не показываются номера рядом с кнопками прыжка, а при 576 px и меньше — выбор размера и быстрый переход. Что всё равно не помещается, переходит на вторую строку; уже 400 px кнопки меньше и стоят теснее, а итог занимает отдельную строку.',
      zh: '设置 <code>responsive</code> 且未指定 <code>size</code> 时，窗口窄于 576 px 即使用小尺寸。无论属性如何，宽度不超过 992 px 时隐藏跳转控件旁的页码，不超过 576 px 时同时隐藏条数选择器和快速跳转。仍放不下的部分换到第二行；窄于 400 px 时控件更小、间距更紧，总数单独占一行。'
    }
  },
  {
    slug: 'simple',
    title: { en: 'Simple form', ru: 'Простой режим', zh: '简洁模式' },
    description: {
      en: '<code>simple</code> shows one field and the number of pages. The number is limited when it is applied (Enter or leaving the field), not while it is typed; ArrowUp goes to the previous page and ArrowDown to the next. <code>onchange</code> is called for an arrow also on the first and the last page, and for <code>0</code> typed on the first one; a number past the last page typed on the last page calls nothing. <code>readOnly</code> shows text instead of a field.',
      ru: '<code>simple</code> показывает одно поле и число страниц. Номер ограничивается при применении (Enter или уход из поля), а не во время набора; стрелка вверх — предыдущая страница, вниз — следующая. <code>onchange</code> вызывается по стрелке и на первой, и на последней странице, а также по <code>0</code>, введённому на первой; номер больше последней страницы, введённый на последней, ничего не вызывает. <code>readOnly</code> показывает текст вместо поля.',
      zh: '<code>simple</code> 只显示一个输入框和总页数。页码在应用时（按 Enter 或离开输入框）才限定范围，而不是在输入时；向上键到上一页，向下键到下一页。在首页和末页按方向键同样会调用 <code>onchange</code>，在首页输入 <code>0</code> 也会；在末页输入大于末页的页码则不调用任何回调。<code>readOnly</code> 以文本代替输入框。'
    }
  },
  {
    slug: 'controlled',
    title: { en: 'Controlled', ru: 'Управляемый', zh: '受控' },
    description: {
      en: 'Bind <code>current</code> and <code>pageSize</code> to read them and to set them from outside. <code>onchange</code> is called for what the user does, not for what the application sets.',
      ru: 'Привяжите <code>current</code> и <code>pageSize</code>, чтобы читать их и задавать снаружи. <code>onchange</code> вызывается на действия пользователя, а не на то, что задаёт приложение.',
      zh: '绑定 <code>current</code> 和 <code>pageSize</code> 以读取并从外部设置。<code>onchange</code> 只在用户操作时调用，应用自行设置时不调用。'
    },
    wide: true
  },
  {
    slug: 'total',
    title: { en: 'Totals', ru: 'Итоги', zh: '总数' },
    description: {
      en: '<code>showTotal</code> is a snippet that gets the number of items and the first and last item of the page.',
      ru: '<code>showTotal</code> — snippet, который получает число элементов, первый и последний элемент страницы.',
      zh: '<code>showTotal</code> 是一个 snippet，接收数据总数以及本页第一条和最后一条的序号。'
    },
    wide: true
  },
  {
    slug: 'single-page',
    title: { en: 'One page and tooltips', ru: 'Одна страница и подсказки', zh: '单页与提示' },
    description: {
      en: '<code>hideOnSinglePage</code> draws nothing while there is one page or none. <code>showTitle={false}</code> leaves out the native tooltips.',
      ru: '<code>hideOnSinglePage</code> не рисует ничего, пока страница одна или их нет. <code>showTitle={false}</code> убирает нативные всплывающие подсказки.',
      zh: '<code>hideOnSinglePage</code> 在只有一页或没有数据时不渲染任何内容。<code>showTitle={false}</code> 去掉原生提示。'
    }
  },
  {
    slug: 'item-render',
    title: { en: 'Your own controls and links', ru: 'Свои кнопки и ссылки', zh: '自定义页码与链接' },
    description: {
      en: '<code>itemRender</code> draws each control in place of the default button. Spread <code>item.attributes</code> on a <code>&lt;button&gt;</code> or on a link and render <code>item.content</code> for the default content; <code>item</code> also has <code>type</code>, <code>page</code>, <code>active</code> and <code>disabled</code>. A link navigates as usual, and one opened in a new tab changes nothing here.',
      ru: '<code>itemRender</code> рисует каждый элемент вместо кнопки по умолчанию. Разверните <code>item.attributes</code> на <code>&lt;button&gt;</code> или на ссылке и отрисуйте <code>item.content</code> для содержимого по умолчанию; у <code>item</code> есть также <code>type</code>, <code>page</code>, <code>active</code> и <code>disabled</code>. Ссылка переходит как обычно, а открытая в новой вкладке ничего здесь не меняет.',
      zh: '<code>itemRender</code> 代替默认按钮绘制每个控件。将 <code>item.attributes</code> 展开到 <code>&lt;button&gt;</code> 或链接上，用 <code>item.content</code> 渲染默认内容；<code>item</code> 还包含 <code>type</code>、<code>page</code>、<code>active</code> 和 <code>disabled</code>。链接照常跳转，在新标签页打开时本页不变。'
    },
    wide: true
  },
  {
    slug: 'locale',
    title: { en: 'Texts', ru: 'Тексты', zh: '文案' },
    description: {
      en: '<code>locale</code> replaces the texts and the names that assistive technology reads. English is built in; the <code>locale</code> of a <code>ConfigProvider</code> sets the language of all components at once.',
      ru: '<code>locale</code> заменяет тексты и имена, которые читают вспомогательные технологии. Встроен английский; <code>locale</code> у <code>ConfigProvider</code> задаёт язык сразу всех компонентов.',
      zh: '<code>locale</code> 替换界面文字以及辅助技术读出的名称。内置英文；<code>ConfigProvider</code> 的 <code>locale</code> 可一次设置所有组件的语言。'
    },
    wide: true
  },
  {
    slug: 'styling',
    title: { en: 'Custom styling', ru: 'Свои стили', zh: '自定义样式' },
    description: {
      en: '<code>class</code> and <code>style</code> go on the root; <code>classNames</code> and <code>styles</code> address the <code>root</code> and every <code>item</code> (previous, next and the pages).',
      ru: '<code>class</code> и <code>style</code> — на корень; <code>classNames</code> и <code>styles</code> задают <code>root</code> и каждый <code>item</code> (назад, вперёд и номера).',
      zh: '<code>class</code> 和 <code>style</code> 作用于根元素；<code>classNames</code> 和 <code>styles</code> 作用于 <code>root</code> 以及每个 <code>item</code>（上一页、下一页和页码）。'
    },
    wide: true
  }
];

export const propRows: ApiRow[] = [
  row('current', 'number', '1', 'The current page, from 1. Use <code>bind:current</code>; a plain value is the initial one. A page outside the range is shown as the nearest one; the value is not rewritten.', 'Текущая страница, с 1. Используйте <code>bind:current</code>; обычное значение — начальное. Страница вне диапазона показывается как ближайшая; значение не переписывается.', '当前页，从 1 开始。使用 <code>bind:current</code>；直接传值为初始值。超出范围时显示最近的页，值本身不改写。'),
  row('pageSize', 'number', '10', 'Items on a page. Use <code>bind:pageSize</code>.', 'Число элементов на странице. Используйте <code>bind:pageSize</code>.', '每页条数。使用 <code>bind:pageSize</code>。'),
  row('total', 'number', '0', 'The number of items, not of pages.', 'Число элементов, а не страниц.', '数据总条数（不是页数）。'),
  row('disabled', 'boolean', 'false', 'Turns off every control, the size changer and the fields.', 'Отключает все элементы, выбор размера и поля.', '禁用所有控件、条数选择器和输入框。'),
  row('size', "'large' | 'medium' | 'middle' | 'small' | 'default'", "'medium'", '<code>middle</code> and <code>default</code> are aliases of <code>medium</code>.', '<code>middle</code> и <code>default</code> — синонимы <code>medium</code>.', '<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。'),
  row('responsive', 'boolean', 'false', 'Without <code>size</code>: small on a window narrower than 576 px.', 'Без <code>size</code>: маленький в окне уже 576 px.', '未指定 <code>size</code> 时：窗口窄于 576 px 使用小尺寸。'),
  row('align', "'start' | 'center' | 'end'", "'start'", 'Where the row stands in its container.', 'Где ряд стоит в контейнере.', '整行在容器中的位置。'),
  row('hideOnSinglePage', 'boolean', 'false', 'Draw nothing while there is one page or none.', 'Не рисовать ничего, пока страница одна или их нет.', '只有一页或没有数据时不渲染。'),
  row('showLessItems', 'boolean', 'false', 'Fewer numbers near the ends, and jumps of 3 pages instead of 5.', 'Меньше номеров у краёв и прыжки на 3 страницы вместо 5.', '两端显示更少页码，跳转 3 页而非 5 页。'),
  row('showSizeChanger', 'boolean | SelectProps', 'total > 50', 'The selector of the page size. An object is given to its <code>Select</code> (<code>showSearch</code> turns a search on, off by default); its <code>value</code> stays ours.', 'Выбор размера страницы. Объект передаётся в его <code>Select</code> (<code>showSearch</code> включает поиск, по умолчанию выключен); <code>value</code> остаётся нашим.', '每页条数选择器。对象会传给它的 <code>Select</code>（<code>showSearch</code> 开启搜索，默认关闭）；<code>value</code> 由组件控制。'),
  row('totalBoundaryShowSizeChanger', 'number', '50', 'Above this <code>total</code> the size changer is shown when <code>showSizeChanger</code> is not given.', 'При <code>total</code> выше этого значения выбор размера показывается, если <code>showSizeChanger</code> не задан.', '未设置 <code>showSizeChanger</code> 时，<code>total</code> 超过该值即显示选择器。'),
  row('pageSizeOptions', 'Array<number | string>', '[10, 20, 50, 100]', 'The sizes to choose from. A current size that is not among them is added in order.', 'Размеры на выбор. Текущий размер, которого среди них нет, добавляется по порядку.', '可选条数。当前值不在其中时按顺序加入。'),
  row('showQuickJumper', 'boolean | { goButton?: boolean | string | Snippet }', 'false', 'A field that jumps to a page; not drawn with one page. <code>goButton</code> adds a button (<code>true</code> for the default text).', 'Поле для перехода к странице; при одной странице не рисуется. <code>goButton</code> добавляет кнопку (<code>true</code> — с текстом по умолчанию).', '跳转到指定页的输入框；只有一页时不显示。<code>goButton</code> 添加按钮（<code>true</code> 使用默认文字）。'),
  row('simple', 'boolean | { readOnly?: boolean }', 'false', 'One field instead of the page numbers.', 'Одно поле вместо номеров страниц.', '用一个输入框代替页码。'),
  row('showTitle', 'boolean', 'true', 'Native tooltips on the controls.', 'Нативные всплывающие подсказки на элементах.', '控件的原生提示。'),
  row('showTotal', 'Snippet<[total: number, range: [number, number]]>', '—', 'A text before the controls: the number of items and the first and last item of the page (<code>[0, 0]</code> with nothing).', 'Текст перед кнопками: число элементов, первый и последний элемент страницы (<code>[0, 0]</code>, если пусто).', '控件前的文字：总条数以及本页首末序号（无数据时为 <code>[0, 0]</code>）。'),
  row('itemRender', 'Snippet<[item: PaginationItemInfo]>', '—', 'Draws a control: <code>type</code> (<code>page</code>, <code>prev</code>, <code>next</code>, <code>jump-prev</code>, <code>jump-next</code>), <code>page</code>, <code>active</code>, <code>disabled</code>, <code>attributes</code> to spread on a button or a link, <code>content</code>.', 'Рисует элемент: <code>type</code> (<code>page</code>, <code>prev</code>, <code>next</code>, <code>jump-prev</code>, <code>jump-next</code>), <code>page</code>, <code>active</code>, <code>disabled</code>, <code>attributes</code> для кнопки или ссылки, <code>content</code>.', '绘制控件：<code>type</code>（<code>page</code>、<code>prev</code>、<code>next</code>、<code>jump-prev</code>、<code>jump-next</code>）、<code>page</code>、<code>active</code>、<code>disabled</code>、可展开到按钮或链接的 <code>attributes</code>、<code>content</code>。'),
  row('locale', 'Partial<PaginationLocale>', 'English', 'The texts and the names read by assistive technology.', 'Тексты и имена, которые читают вспомогательные технологии.', '界面文字及辅助技术读出的名称。'),
  row('onchange', '(page: number, pageSize: number, info?: { recommendPage: number }) => void', '—', 'The user changed the page or the page size; <code>info</code> only with the size. The arrows of the simple form and some typed numbers call it also when the page stays.', 'Пользователь изменил страницу или размер; <code>info</code> — только при смене размера. Стрелки простого режима и некоторые введённые номера вызывают его и тогда, когда страница не меняется.', '用户改变页码或每页条数时调用；<code>info</code> 仅在改变条数时提供。简洁模式的方向键以及某些输入的页码，即使页码未变也会调用。'),
  row('onshowsizechange', '(current: number, size: number) => void', '—', 'A size was chosen; called before <code>onchange</code>, with the page of before.', 'Выбран размер; вызывается перед <code>onchange</code> с прежней страницей.', '选择条数时在 <code>onchange</code> 之前调用，参数为原页码。'),
  row('classNames', '{ root?: string; item?: string }', '—', 'Classes of the parts; <code>item</code> is previous, next and every page.', 'Классы частей; <code>item</code> — назад, вперёд и каждый номер.', '各部分的类名；<code>item</code> 指上一页、下一页和每个页码。'),
  row('styles', '{ root?: SemanticStyle; item?: SemanticStyle }', '—', 'Inline styles of the parts.', 'Инлайновые стили частей.', '各部分的行内样式。'),
  row('class', 'string', '—', 'Extra class of the root. Other attributes (<code>id</code>, <code>aria-label</code>, <code>data-*</code>) go there too.', 'Доп. класс корня. Туда же уходят остальные атрибуты (<code>id</code>, <code>aria-label</code>, <code>data-*</code>).', '根元素的额外类名。其他属性（<code>id</code>、<code>aria-label</code>、<code>data-*</code>）也加在根元素上。'),
  row('style', 'string', '—', 'Inline style of the root.', 'Инлайновый стиль корня.', '根元素的行内样式。')
];

export const tokenRows: TokenRow[] = [
  token('--ads-pagination-item-size', 'var(--ads-control-height)', 'Height and least width of a control (medium).', 'Высота и минимальная ширина элемента (medium).', '控件高度与最小宽度（中号）。'),
  token('--ads-pagination-item-size-sm', 'var(--ads-control-height-sm)', 'The same for <code>small</code>.', 'То же для <code>small</code>.', '<code>small</code> 尺寸的对应值。'),
  token('--ads-pagination-item-size-lg', 'var(--ads-control-height-lg)', 'The same for <code>large</code>.', 'То же для <code>large</code>.', '<code>large</code> 尺寸的对应值。'),
  token('--ads-pagination-gap', '8px', 'Space between the controls.', 'Расстояние между элементами.', '控件间距。'),
  token('--ads-pagination-gap-sm', '4px', 'The same for <code>small</code>.', 'То же для <code>small</code>.', '<code>small</code> 尺寸的间距。'),
  token('--ads-pagination-gap-lg', '12px', 'The same for <code>large</code>.', 'То же для <code>large</code>.', '<code>large</code> 尺寸的间距。'),
  token('--ads-pagination-options-gap', '16px', 'Space before the size changer and the quick jumper.', 'Отступ перед выбором размера и быстрым переходом.', '条数选择器与快速跳转前的间距。'),
  token('--ads-pagination-options-gap-sm', '2px', 'The same for <code>small</code>.', 'То же для <code>small</code>.', '<code>small</code> 尺寸的对应值。'),
  token('--ads-pagination-item-radius', 'var(--ads-radius-md)', 'Corner radius of a control.', 'Скругление элемента.', '控件圆角。'),
  token('--ads-pagination-item-padding-inline', '6px', 'Room at the sides of a number and of a field.', 'Отступы по бокам номера и поля.', '页码与输入框的左右内边距。'),
  token('--ads-pagination-field-width', '50px', 'Width of the two number fields.', 'Ширина двух числовых полей.', '两个数字输入框的宽度。'),
  token('--ads-pagination-field-width-sm', '44px', 'The same for <code>small</code>.', 'То же для <code>small</code>.', '<code>small</code> 尺寸的宽度。'),
  token('--ads-pagination-arrow-size', '12px', 'Size of the arrow icons.', 'Размер стрелок.', '箭头图标大小。'),
  token('--ads-pagination-item-bg', 'var(--ads-color-bg-container)', 'Background of a page.', 'Фон номера.', '页码背景。'),
  token('--ads-pagination-item-hover-border', 'var(--ads-color-primary-hover)', 'Border of a page under the pointer.', 'Рамка номера под курсором.', '悬停页码的边框。'),
  token('--ads-pagination-item-hover-color', 'var(--ads-color-primary-text-hover)', 'Text of a page under the pointer.', 'Текст номера под курсором.', '悬停页码的文字颜色。'),
  token('--ads-pagination-item-active-bg', 'var(--ads-color-bg-container)', 'Background of the current page.', 'Фон текущей страницы.', '当前页背景。'),
  token('--ads-pagination-item-active-border', 'var(--ads-color-primary)', 'Border of the current page.', 'Рамка текущей страницы.', '当前页边框。'),
  token('--ads-pagination-item-active-color', 'var(--ads-color-primary-text)', 'Text of the current page.', 'Текст текущей страницы.', '当前页文字颜色。'),
  token('--ads-pagination-item-disabled-active-bg', 'rgba(0, 0, 0, 0.15)', 'Background of the current page while disabled.', 'Фон текущей страницы в отключённом состоянии.', '禁用时当前页的背景。'),
  token('--ads-pagination-ellipsis-color', 'rgba(0, 0, 0, 0.25)', 'The ellipsis of a jump control. <code>tokens-accessible.css</code> darkens it to #737373.', 'Многоточие кнопки прыжка. <code>tokens-accessible.css</code> затемняет его до #737373.', '跳转控件的省略号。<code>tokens-accessible.css</code> 将其加深为 #737373。'),
  token('--ads-pagination-fold-arrow-color', 'var(--ads-color-primary)', 'The double arrow of a jump control.', 'Двойная стрелка кнопки прыжка.', '跳转控件的双箭头。')
];
