// Data of the Drawer page. The tables are checked against the source by tests/docs/drawer-page.test.ts.
import type { ApiRow, DemoMeta, TokenRow } from './button.ts';

const row = (name: string, type: string, defaultValue: string, en: string, ru: string, zh: string): ApiRow => ({ name, description: { en, ru, zh }, type, default: defaultValue });
const token = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: { en, ru, zh } });

export const demos: DemoMeta[] = [
  {
    slug: 'basic',
    title: { en: 'Basic', ru: 'Базовый пример', zh: '基本用法' },
    description: {
      en: 'A Drawer written into the markup with <code>bind:open</code>. The close button, a press on the mask and Escape close it by themselves; <code>onclose</code> hears each of them first, and <code>onafteropenchange</code> says when the slide has ended.',
      ru: 'Drawer, записанный в разметке, с <code>bind:open</code>. Кнопка закрытия, нажатие на маску и Escape закрывают его сами; <code>onclose</code> слышит каждое из них первым, а <code>onafteropenchange</code> сообщает, когда анимация закончилась.',
      zh: '写在模板中的抽屉，配合 <code>bind:open</code> 使用。关闭按钮、点击遮罩和 Escape 都会自动关闭它；<code>onclose</code> 会先收到通知，<code>onafteropenchange</code> 在动画结束时触发。'
    }
  },
  {
    slug: 'placement',
    title: { en: 'Placement', ru: 'Сторона', zh: '自定义位置' },
    description: {
      en: '<code>placement</code> is the side the panel comes from: <code>top</code>, <code>right</code> (the default), <code>bottom</code> or <code>left</code>. The sides are physical, so <code>left</code> stays on the left in right-to-left text.',
      ru: '<code>placement</code> — сторона, с которой выезжает панель: <code>top</code>, <code>right</code> (по умолчанию), <code>bottom</code> или <code>left</code>. Стороны физические: <code>left</code> остаётся слева и в тексте справа налево.',
      zh: '<code>placement</code> 决定面板从哪一侧滑出：<code>top</code>、<code>right</code>（默认）、<code>bottom</code> 或 <code>left</code>。方向是物理方向，在从右到左的文本中 <code>left</code> 仍在左侧。'
    }
  },
  {
    slug: 'size',
    title: { en: 'Size', ru: 'Размер', zh: '预设尺寸' },
    description: {
      en: '<code>size</code> is <code>default</code> (378 px), <code>large</code> (736 px), a number in px, or any CSS length. It is the width of a left or right panel and the height of a top or bottom one; the panel is never larger than the page.',
      ru: '<code>size</code> — <code>default</code> (378 px), <code>large</code> (736 px), число в px или любая CSS-длина. Это ширина левой или правой панели и высота верхней или нижней; панель никогда не больше страницы.',
      zh: '<code>size</code> 可以是 <code>default</code>（378 px）、<code>large</code>（736 px）、以 px 为单位的数字，或任意 CSS 长度。它是左右面板的宽度、上下面板的高度；面板不会超过页面。'
    }
  },
  {
    slug: 'header',
    title: { en: 'Header', ru: 'Шапка', zh: '头部' },
    description: {
      en: 'The header holds the close button (at the start by default), the title and the <code>extra</code> actions at the end. <code>closable</code> moves the button with <code>placement: \'end\'</code>, disables it, or removes it; <code>closeIcon</code> replaces the cross.',
      ru: 'В шапке кнопка закрытия (по умолчанию в начале), заголовок и действия <code>extra</code> в конце. <code>closable</code> переносит кнопку (<code>placement: \'end\'</code>), отключает её или убирает; <code>closeIcon</code> заменяет крестик.',
      zh: '头部包含关闭按钮（默认在起始端）、标题，以及位于末端的 <code>extra</code> 操作区。<code>closable</code> 可以用 <code>placement: \'end\'</code> 移动按钮、禁用或移除它；<code>closeIcon</code> 可替换叉号。'
    }
  },
  {
    slug: 'footer',
    title: { en: 'Footer', ru: 'Подвал', zh: '页脚' },
    description: {
      en: '<code>footer</code> is a text, a number or a snippet. It stays at the bottom of the panel while the body scrolls; with no <code>footer</code> there is none.',
      ru: '<code>footer</code> — текст, число или snippet. Он остаётся внизу панели, пока тело прокручивается; без <code>footer</code> подвала нет.',
      zh: '<code>footer</code> 可以是文本、数字或 snippet。正文滚动时它固定在面板底部；不设置 <code>footer</code> 则没有页脚。'
    }
  },
  {
    slug: 'form',
    title: { en: 'A form in a Drawer', ru: 'Форма в Drawer', zh: '抽屉中的表单' },
    description: {
      en: 'A <code>Form</code> in the body and the buttons in the <code>footer</code>: the task stays in the context of the page. The footer asks the form to validate, and the Drawer stays open while a field is wrong.',
      ru: '<code>Form</code> в теле и кнопки в <code>footer</code>: задача остаётся в контексте страницы. Подвал просит форму проверить поля, и Drawer остаётся открытым, пока какое-то поле неверно.',
      zh: '正文中放置 <code>Form</code>，按钮放在 <code>footer</code>：任务保留在页面的上下文中。页脚触发表单校验，字段有误时抽屉保持打开。'
    }
  },
  {
    slug: 'mask',
    title: { en: 'Mask and keys', ru: 'Маска и клавиши', zh: '遮罩与键盘' },
    description: {
      en: 'With a mask the Drawer is modal: the page is locked and out of reach. <code>mask.closable: false</code> keeps a press from closing it, <code>keyboard: false</code> turns Escape off, and <code>mask: false</code> makes a panel beside the page: it works while the panel is open.',
      ru: 'С маской Drawer модальный: страница заблокирована и недоступна. <code>mask.closable: false</code> не даёт закрыть его нажатием, <code>keyboard: false</code> отключает Escape, а <code>mask: false</code> делает панель рядом со страницей: страница работает, пока панель открыта.',
      zh: '有遮罩时抽屉是模态的：页面被锁定且不可访问。<code>mask.closable: false</code> 使点击遮罩不再关闭，<code>keyboard: false</code> 关闭 Escape，<code>mask: false</code> 则成为页面旁的面板：打开时页面仍可操作。'
    }
  },
  {
    slug: 'nested',
    title: { en: 'Nested Drawers', ru: 'Вложенные Drawer', zh: '多层抽屉' },
    description: {
      en: 'A Drawer written inside another one is nested. While it is open the parent moves aside by its own <code>push</code> distance (180 px by default, <code>false</code> for none), and only for a child of the same side. Only the lowest layer dims the page: the nested Drawer keeps a clear mask that still takes a press outside it.',
      ru: 'Drawer, записанный внутри другого, вложенный. Пока он открыт, родитель сдвигается на расстояние своего <code>push</code> (по умолчанию 180 px, <code>false</code> — не двигать) — и только для потомка с той же стороны. Страницу затемняет только нижний слой: у вложенного Drawer остаётся прозрачная маска, которая по-прежнему принимает нажатие снаружи.',
      zh: '写在另一个抽屉内部的抽屉是嵌套的。它打开时，父抽屉按自己的 <code>push</code> 距离让位（默认 180 px，<code>false</code> 表示不动），且仅对同一侧的子抽屉生效。只有最底层会让页面变暗：嵌套的抽屉保留一层透明遮罩，仍可响应在其外部的点击。'
    }
  },
  {
    slug: 'container',
    title: { en: 'Render in place', ru: 'Рисовать на месте', zh: '渲染在当前 DOM' },
    description: {
      en: '<code>container</code> is an element, a function, a selector, or <code>false</code> to leave the Drawer where it is written. In place it covers its nearest positioned parent only and is a panel of that region, not a modal: the rest of the page works.',
      ru: '<code>container</code> — элемент, функция, селектор или <code>false</code>, чтобы оставить Drawer там, где он записан. На месте он закрывает только ближайшего позиционированного родителя и является панелью этой области, а не модальным окном: остальная страница работает.',
      zh: '<code>container</code> 可以是元素、函数、选择器，或 <code>false</code>（保留在书写位置）。原位渲染时它只覆盖最近的定位父元素，是该区域的面板而不是模态：页面其余部分仍可操作。'
    },
    wide: true
  },
  {
    slug: 'destroy',
    title: { en: 'Keep or remove the content', ru: 'Хранить или убирать содержимое', zh: '销毁与预渲染' },
    description: {
      en: 'By default the content stays in the page after a close. <code>destroyOnHidden</code> removes it on every close; <code>forceRender</code> puts it in the page, hidden, before the first opening.',
      ru: 'По умолчанию содержимое остаётся в странице после закрытия. <code>destroyOnHidden</code> убирает его при каждом закрытии; <code>forceRender</code> кладёт его в страницу скрытым до первого открытия.',
      zh: '默认情况下内容在关闭后仍保留在页面中。<code>destroyOnHidden</code> 在每次关闭时移除内容；<code>forceRender</code> 在首次打开前就把内容放入页面（隐藏）。'
    }
  },
  {
    slug: 'styling',
    title: { en: 'Custom semantic styling', ru: 'Свои стили частей', zh: '自定义语义样式' },
    description: {
      en: '<code>class</code> and <code>style</code> go on the panel, <code>rootClassName</code> and <code>rootStyle</code> on the layer, and <code>classNames</code> and <code>styles</code> on each of the eleven parts. <code>zIndex</code> sets the level of the layer.',
      ru: '<code>class</code> и <code>style</code> — на панель, <code>rootClassName</code> и <code>rootStyle</code> — на слой, <code>classNames</code> и <code>styles</code> — на каждую из одиннадцати частей. <code>zIndex</code> задаёт уровень слоя.',
      zh: '<code>class</code> 和 <code>style</code> 作用于面板，<code>rootClassName</code> 和 <code>rootStyle</code> 作用于外层，<code>classNames</code> 和 <code>styles</code> 作用于十一个部分中的每一个。<code>zIndex</code> 设置层级。'
    }
  },
  {
    slug: 'render',
    title: { en: 'Custom content render', ru: 'Своя обёртка содержимого', zh: '自定义内容渲染' },
    description: {
      en: '<code>drawerRender</code> gets the content of the panel (header, body, footer) as a snippet and may wrap it.',
      ru: '<code>drawerRender</code> получает содержимое панели (шапку, тело, подвал) как snippet и может обернуть его.',
      zh: '<code>drawerRender</code> 以 snippet 形式接收面板内容（头部、正文、页脚），并可对其进行包装。'
    }
  },
  {
    slug: 'focusable',
    title: { en: 'Focus', ru: 'Фокус', zh: '焦点' },
    description: {
      en: 'By default focus goes to the panel, Tab stays inside and focus goes back to the button that opened it. <code>focusable</code> turns the trap (<code>trap</code>) or the return (<code>focusTriggerAfterClose</code>) off.',
      ru: 'По умолчанию фокус уходит в панель, Tab остаётся внутри, а после закрытия фокус возвращается на кнопку, которая её открыла. <code>focusable</code> отключает ловушку (<code>trap</code>) или возврат (<code>focusTriggerAfterClose</code>).',
      zh: '默认情况下焦点移入面板，Tab 保持在内部，关闭后焦点回到打开它的按钮。<code>focusable</code> 可以关闭焦点陷阱（<code>trap</code>）或焦点返回（<code>focusTriggerAfterClose</code>）。'
    }
  },
  {
    slug: 'select',
    title: { en: 'A Select inside', ru: 'Select внутри', zh: '内部的 Select' },
    description: {
      en: 'The list of a <code>Select</code> opens above the Drawer and takes typing; Escape closes the list first and the Drawer on the second press.',
      ru: 'Список <code>Select</code> открывается поверх Drawer и принимает ввод; Escape сначала закрывает список, а при втором нажатии — Drawer.',
      zh: '<code>Select</code> 的下拉列表显示在抽屉之上并支持输入；Escape 先关闭列表，再次按下才关闭抽屉。'
    }
  },
  {
    slug: 'long',
    title: { en: 'A long body', ru: 'Длинное тело', zh: '长内容' },
    description: {
      en: 'A long body scrolls on its own: the header and the footer stay in place, and the page behind does not scroll or jump.',
      ru: 'Длинное тело прокручивается само: шапка и подвал остаются на месте, а страница позади не прокручивается и не прыгает.',
      zh: '较长的正文自行滚动：头部和页脚保持原位，背后的页面不会滚动或跳动。'
    }
  },
  {
    slug: 'resizable',
    title: { en: 'Resizable', ru: 'Изменяемый размер', zh: '可调整大小' },
    description: {
      en: '<code>resizable</code> draws a strip on the inner edge: drag it, or focus it and press the arrow keys (10 px, Shift 50 px), Home and End. <code>minSize</code> and <code>maxSize</code> set the stops, and the callbacks report the size. The size stays after a close.',
      ru: '<code>resizable</code> рисует полосу на внутреннем краю: тяните её или поставьте на неё фокус и нажимайте стрелки (10 px, с Shift 50 px), Home и End. <code>minSize</code> и <code>maxSize</code> задают границы, а колбэки сообщают размер. После закрытия размер сохраняется.',
      zh: '<code>resizable</code> 在内侧边缘绘制一个拖动条：可以拖动，也可以聚焦后按方向键（10 px，Shift 为 50 px）、Home 和 End。<code>minSize</code> 与 <code>maxSize</code> 设置边界，回调会报告尺寸。关闭后尺寸保持不变。'
    }
  },
  {
    slug: 'long-field',
    title: { en: 'A field below a long list', ru: 'Поле под длинным списком', zh: '长列表下方的输入框' },
    description: {
      en: 'Tab goes around inside the Drawer, and the element it goes to is always scrolled into view. Open the list and press Tab, then Shift+Tab: focus goes from the close button to the field at the very bottom, and the page behind stays in place.',
      ru: 'Tab ходит по кругу внутри Drawer, и элемент, на который он перешёл, всегда прокручивается в видимую область. Откройте список, нажмите Tab, затем Shift+Tab: фокус перейдёт с крестика на поле в самом низу, а страница позади останется на месте.',
      zh: 'Tab 在抽屉内循环，获得焦点的元素总会滚动到可见区域。打开清单，按 Tab，再按 Shift+Tab：焦点会从关闭按钮移到最底部的输入框，背后的页面保持不动。'
    }
  }
];

const parts = 'root, mask, wrapper, section, header, title, close, extra, body, footer, dragger';
const classNamesType = '{ root?: string; mask?: string; wrapper?: string; section?: string; header?: string; title?: string; close?: string; extra?: string; body?: string; footer?: string; dragger?: string }';
const stylesType = '{ root?: SemanticStyle; mask?: SemanticStyle; wrapper?: SemanticStyle; section?: SemanticStyle; header?: SemanticStyle; title?: SemanticStyle; close?: SemanticStyle; extra?: SemanticStyle; body?: SemanticStyle; footer?: SemanticStyle; dragger?: SemanticStyle }';

export const propRows: ApiRow[] = [
  row('open', 'boolean', 'false', 'Whether the Drawer is shown. <code>bind:open</code> works: a way to close sets it to <code>false</code>.', 'Показан ли Drawer. Работает <code>bind:open</code>: способ закрытия ставит <code>false</code>.', '抽屉是否显示。支持 <code>bind:open</code>：关闭操作会将其设为 <code>false</code>。'),
  row('title', 'string | number | Snippet', 'none', 'The title; it names the panel. <code>0</code> is shown. With no title give the Drawer an <code>aria-label</code>.', 'Заголовок; он задаёт имя панели. <code>0</code> показывается. Без заголовка задайте Drawer <code>aria-label</code>.', '标题，同时也是面板的名称。<code>0</code> 会显示。没有标题时请给抽屉设置 <code>aria-label</code>。'),
  row('extra', 'string | number | Snippet', 'none', 'The actions at the end of the header. A header with an extra alone is drawn.', 'Действия в конце шапки. Шапка рисуется и при одном <code>extra</code>.', '头部末端的操作区。仅设置 <code>extra</code> 也会渲染头部。'),
  row('children', 'Snippet', 'none', 'The body. It scrolls on its own.', 'Тело. Прокручивается само.', '正文，自行滚动。'),
  row('footer', 'string | number | Snippet', 'none', 'The footer, at the bottom of the panel. None without it.', 'Подвал внизу панели. Без него подвала нет.', '位于面板底部的页脚。不设置则没有页脚。'),
  row('placement', "'top' | 'right' | 'bottom' | 'left'", "'right'", 'The side the panel comes from. The sides are physical.', 'Сторона, с которой выезжает панель. Стороны физические.', '面板滑出的方向。方向为物理方向。'),
  row('size', "'default' | 'large' | number | string", "'default'", 'The width of a left or right panel, the height of a top or bottom one. <code>default</code> is 378 px, <code>large</code> 736 px; a number is px; a string is a CSS length. It replaces the deprecated <code>width</code> and <code>height</code>.', 'Ширина левой или правой панели, высота верхней или нижней. <code>default</code> — 378 px, <code>large</code> — 736 px; число — px; строка — CSS-длина. Заменяет устаревшие <code>width</code> и <code>height</code>.', '左右面板的宽度、上下面板的高度。<code>default</code> 为 378 px，<code>large</code> 为 736 px；数字为 px；字符串为 CSS 长度。取代已弃用的 <code>width</code> 与 <code>height</code>。'),
  row('closable', "boolean | { closeIcon?: Snippet; disabled?: boolean; placement?: 'start' | 'end'; 'aria-label'?: string }", 'true', 'The close button. <code>false</code> removes it; <code>disabled</code> shows it and it does nothing; <code>placement</code> is logical and mirrors in right-to-left; <code>aria-label</code> is its name (default <code>Close</code>).', 'Кнопка закрытия. <code>false</code> убирает её; <code>disabled</code> показывает, но она ничего не делает; <code>placement</code> логическое и зеркалится справа налево; <code>aria-label</code> — её имя (по умолчанию <code>Close</code>).', '关闭按钮。<code>false</code> 移除；<code>disabled</code> 显示但不起作用；<code>placement</code> 为逻辑方向，从右到左时会镜像；<code>aria-label</code> 是它的名称（默认 <code>Close</code>）。'),
  row('closeIcon', 'Snippet', 'a cross', 'Replaces the cross. To hide the button use <code>closable: false</code>.', 'Заменяет крестик. Чтобы скрыть кнопку, используйте <code>closable: false</code>.', '替换叉号。要隐藏按钮请使用 <code>closable: false</code>。'),
  row('mask', 'boolean | { enabled?: boolean; closable?: boolean }', 'true', 'The dimmed backdrop. Only the lowest of the open layers (Drawers and Modals) dims the page; a layer above keeps a clear mask that still takes the press. <code>closable</code> (default <code>true</code>): a press on it asks to close. <strong>With no mask the Drawer is not modal</strong>: the page is not locked, not out of reach, Tab is not trapped, <code>aria-modal</code> is <code>false</code>.', 'Затемнённая подложка. Страницу затемняет только нижний из открытых слоёв (Drawer и Modal); слой выше сохраняет прозрачную маску, которая принимает нажатие. <code>closable</code> (по умолчанию <code>true</code>): нажатие на неё просит закрыть. <strong>Без маски Drawer не модальный</strong>: страница не блокируется и доступна, Tab не запирается, <code>aria-modal</code> — <code>false</code>.', '半透明遮罩。只有已打开图层（抽屉与对话框）中最底层会让页面变暗，其上的图层保留一层透明遮罩，仍可响应点击。<code>closable</code>（默认 <code>true</code>）：点击遮罩会请求关闭。<strong>没有遮罩时抽屉不是模态的</strong>：页面不被锁定、可访问，Tab 不被限制，<code>aria-modal</code> 为 <code>false</code>。'),
  row('keyboard', 'boolean', 'true', 'Escape closes the Drawer. A modal Drawer takes Escape when it is the top layer; a non-modal one only while focus is inside it.', 'Escape закрывает Drawer. Модальный берёт Escape, когда он верхний слой; немодальный — только пока фокус внутри него.', 'Escape 关闭抽屉。模态抽屉在位于最上层时响应 Escape；非模态抽屉仅在焦点位于其内部时响应。'),
  row('push', 'boolean | { distance?: string | number }', '{ distance: 180 }', 'How <em>this</em> Drawer moves aside when a nested Drawer of the same side opens. <code>false</code> keeps it still; a number is px, a string a CSS length.', 'Как <em>этот</em> Drawer сдвигается, когда открывается вложенный с той же стороны. <code>false</code> — не двигать; число — px, строка — CSS-длина.', '同一侧的嵌套抽屉打开时，<em>当前</em>抽屉如何让位。<code>false</code> 表示不动；数字为 px，字符串为 CSS 长度。'),
  row('zIndex', 'number', '1000', 'The <code>z-index</code> of the layer (token <code>--ads-drawer-z-index</code>): the level of the Modal, under the popup layers.', '<code>z-index</code> слоя (токен <code>--ads-drawer-z-index</code>): уровень Modal, ниже слоёв всплывающих панелей.', '层级的 <code>z-index</code>（令牌 <code>--ads-drawer-z-index</code>）：与 Modal 同级，低于弹出层。'),
  row('container', 'HTMLElement | (() => HTMLElement) | string | false', 'document.body', 'Where the layer goes: an element, a function, a selector. <code>false</code> leaves the Drawer where it is written: it covers its nearest positioned parent only and is not modal.', 'Куда помещается слой: элемент, функция, селектор. <code>false</code> оставляет Drawer там, где он записан: он закрывает только ближайшего позиционированного родителя и не модальный.', '图层放置的位置：元素、函数或选择器。<code>false</code> 保留在书写位置：只覆盖最近的定位父元素，且不是模态。'),
  row('destroyOnHidden', 'boolean', 'false', 'Remove the content on every close.', 'Убирать содержимое при каждом закрытии.', '每次关闭时移除内容。'),
  row('forceRender', 'boolean', 'false', 'Put the Drawer in the page, hidden, before the first opening.', 'Положить Drawer в страницу скрытым до первого открытия.', '在首次打开前就把抽屉放入页面（隐藏）。'),
  row('focusable', '{ trap?: boolean; focusTriggerAfterClose?: boolean }', '{ trap: true, focusTriggerAfterClose: true }', 'Focus. <code>trap</code>: Tab and Shift+Tab stay inside (a modal Drawer). <code>focusTriggerAfterClose</code>: focus goes back to what had it before. On open focus goes to the panel itself.', 'Фокус. <code>trap</code>: Tab и Shift+Tab остаются внутри (модальный Drawer). <code>focusTriggerAfterClose</code>: фокус возвращается туда, где был. При открытии фокус уходит на саму панель.', '焦点。<code>trap</code>：Tab 与 Shift+Tab 保持在内部（模态抽屉）。<code>focusTriggerAfterClose</code>：关闭后焦点回到原处。打开时焦点移至面板本身。'),
  row('resizable', "boolean | { onresizestart?: () => void; onresize?: (size: number) => void; onresizeend?: () => void; 'aria-label'?: string }", 'false', 'A strip on the inner edge that the pointer or the arrow keys move (a focusable <code>separator</code>). The callbacks report the size in px; a key press is one gesture. The size stays after a close and goes when <code>size</code> or <code>placement</code> changes.', 'Полоса на внутреннем краю, которую двигают указатель или стрелки (<code>separator</code> с фокусом). Колбэки сообщают размер в px; нажатие клавиши — один жест. Размер сохраняется после закрытия и сбрасывается при смене <code>size</code> или <code>placement</code>.', '内侧边缘的拖动条，可用指针或方向键移动（可聚焦的 <code>separator</code>）。回调以 px 报告尺寸；一次按键算一次操作。关闭后尺寸保持，<code>size</code> 或 <code>placement</code> 变化时重置。'),
  row('maxSize', 'number', 'the container', 'The largest size, in px, while resizing. Never larger than the container.', 'Наибольший размер в px при изменении. Не больше контейнера.', '调整大小时的最大尺寸（px）。不会超过容器。'),
  row('minSize', 'number', '100', 'The smallest size, in px, while resizing. Ours: React has none, and its panel shrank to 7 px.', 'Наименьший размер в px при изменении. Наше: в React его нет, и панель там сжималась до 7 px.', '调整大小时的最小尺寸（px）。这是我们的补充：React 没有最小值，面板可缩到 7 px。'),
  row('drawerRender', 'Snippet<[Snippet]>', 'none', 'Gets the content of the panel (header, body, footer) as a snippet and may wrap it.', 'Получает содержимое панели (шапку, тело, подвал) как snippet и может обернуть его.', '以 snippet 形式接收面板内容（头部、正文、页脚），可进行包装。'),
  row('class', 'string', 'none', 'A class on the panel (the <code>section</code>).', 'Класс панели (<code>section</code>).', '面板（<code>section</code>）上的类名。'),
  row('style', 'string', 'none', 'A style on the panel.', 'Стиль панели.', '面板上的样式。'),
  row('rootClassName', 'string', 'none', 'A class on the layer that holds the mask and the panel.', 'Класс слоя, в котором маска и панель.', '包含遮罩与面板的外层上的类名。'),
  row('rootStyle', 'string', 'none', 'A style on the layer.', 'Стиль слоя.', '外层上的样式。'),
  row('classNames', classNamesType, 'none', `Classes for the parts: ${parts}.`, `Классы частей: ${parts}.`, `各部分的类名：${parts}。`),
  row('styles', stylesType, 'none', `Inline styles for the same parts.`, 'Инлайн-стили тех же частей.', '相同各部分的内联样式。'),
  row('onclose', '(event: MouseEvent | KeyboardEvent) => void', 'none', 'The close button, the mask or Escape asked to close. The Drawer closes after the call unless it calls <code>event.preventDefault()</code>.', 'Кнопка закрытия, маска или Escape просят закрыть. После вызова Drawer закрывается, если не вызван <code>event.preventDefault()</code>.', '关闭按钮、遮罩或 Escape 请求关闭。调用之后抽屉会关闭，除非调用了 <code>event.preventDefault()</code>。'),
  row('onafteropenchange', '(open: boolean) => void', 'none', 'After the enter animation (<code>true</code>) or the leave animation (<code>false</code>) ends; at once under <code>prefers-reduced-motion</code>.', 'После окончания анимации появления (<code>true</code>) или ухода (<code>false</code>); сразу при <code>prefers-reduced-motion</code>.', '进入动画（<code>true</code>）或离开动画（<code>false</code>）结束后触发；在 <code>prefers-reduced-motion</code> 下立即触发。')
];

export const tokenRows: TokenRow[] = [
  token('--ads-drawer-z-index', '1000', 'The level of the layer.', 'Уровень слоя.', '图层层级。'),
  token('--ads-drawer-mask-bg', 'rgba(0, 0, 0, 0.45)', 'The colour of the mask.', 'Цвет маски.', '遮罩颜色。'),
  token('--ads-drawer-bg', '#ffffff', 'The background of the panel.', 'Фон панели.', '面板背景。'),
  token('--ads-drawer-size', '378px', 'The size <code>default</code>.', 'Размер <code>default</code>.', '<code>default</code> 尺寸。'),
  token('--ads-drawer-size-lg', '736px', 'The size <code>large</code>.', 'Размер <code>large</code>.', '<code>large</code> 尺寸。'),
  token('--ads-drawer-shadow-right', '-6px 0 16px 0 rgba(0, 0, 0, 0.08), -3px 0 6px -4px rgba(0, 0, 0, 0.12), -9px 0 28px 8px rgba(0, 0, 0, 0.05)', 'The shadow of a right panel (cast to the left).', 'Тень правой панели (падает влево).', '右侧面板的阴影（向左投射）。'),
  token('--ads-drawer-shadow-left', '6px 0 16px 0 rgba(0, 0, 0, 0.08), 3px 0 6px -4px rgba(0, 0, 0, 0.12), 9px 0 28px 8px rgba(0, 0, 0, 0.05)', 'The shadow of a left panel.', 'Тень левой панели.', '左侧面板的阴影。'),
  token('--ads-drawer-shadow-top', '0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)', 'The shadow of a top panel.', 'Тень верхней панели.', '顶部面板的阴影。'),
  token('--ads-drawer-shadow-bottom', '0 -6px 16px 0 rgba(0, 0, 0, 0.08), 0 -3px 6px -4px rgba(0, 0, 0, 0.12), 0 -9px 28px 8px rgba(0, 0, 0, 0.05)', 'The shadow of a bottom panel.', 'Тень нижней панели.', '底部面板的阴影。'),
  token('--ads-drawer-header-padding', '16px 24px', 'The padding of the header.', 'Внутренний отступ шапки.', '头部内边距。'),
  token('--ads-drawer-header-border', 'rgba(5, 5, 5, 0.06)', 'The line under the header.', 'Линия под шапкой.', '头部下方的分隔线。'),
  token('--ads-drawer-title-color', 'rgba(0, 0, 0, 0.88)', 'The colour of the title.', 'Цвет заголовка.', '标题颜色。'),
  token('--ads-drawer-title-font-size', '16px', 'The font size of the title.', 'Размер шрифта заголовка.', '标题字号。'),
  token('--ads-drawer-title-line-height', '24px', 'The line height of the title.', 'Высота строки заголовка.', '标题行高。'),
  token('--ads-drawer-title-font-weight', '600', 'The weight of the title.', 'Насыщенность заголовка.', '标题字重。'),
  token('--ads-drawer-close-size', '24px', 'The size of the close button.', 'Размер кнопки закрытия.', '关闭按钮尺寸。'),
  token('--ads-drawer-close-gap', '8px', 'The gap between the close button and the title.', 'Промежуток между кнопкой закрытия и заголовком.', '关闭按钮与标题的间距。'),
  token('--ads-drawer-close-color', 'rgba(0, 0, 0, 0.45)', 'The colour of the close button.', 'Цвет кнопки закрытия.', '关闭按钮颜色。'),
  token('--ads-drawer-close-color-hover', 'rgba(0, 0, 0, 0.88)', 'The colour of the close button on the hover.', 'Цвет кнопки закрытия при наведении.', '悬停时关闭按钮的颜色。'),
  token('--ads-drawer-close-bg-hover', 'rgba(0, 0, 0, 0.06)', 'The fill of the close button on the hover.', 'Заливка кнопки закрытия при наведении.', '悬停时关闭按钮的填充色。'),
  token('--ads-drawer-body-color', 'rgba(0, 0, 0, 0.88)', 'The colour of the text.', 'Цвет текста.', '文本颜色。'),
  token('--ads-drawer-body-padding', '24px', 'The padding of the body.', 'Внутренний отступ тела.', '正文内边距。'),
  token('--ads-drawer-footer-padding', '8px 16px', 'The padding of the footer.', 'Внутренний отступ подвала.', '页脚内边距。'),
  token('--ads-drawer-footer-border', 'rgba(5, 5, 5, 0.06)', 'The line above the footer.', 'Линия над подвалом.', '页脚上方的分隔线。'),
  token('--ads-drawer-motion-duration', '0.3s', 'The duration of the slide and of the fade of the mask.', 'Длительность выезда и появления маски.', '滑动与遮罩淡入淡出的时长。'),
  token('--ads-drawer-motion-ease', 'ease', 'The curve of the slide and of the fade.', 'Кривая выезда и появления маски.', '滑动与淡入淡出的曲线。'),
  token('--ads-drawer-dragger-size', '4px', 'The width of the visible line of the resize strip.', 'Ширина видимой линии полосы изменения размера.', '调整大小拖动条可见线条的宽度。'),
  token('--ads-drawer-dragger-hit', '8px', 'The width of the area that takes a press, half of it outside the panel.', 'Ширина области, принимающей нажатие; половина — за пределами панели.', '可响应点击的区域宽度，一半位于面板之外。'),
  token('--ads-drawer-dragger-hover-bg', 'var(--ads-color-primary)', 'The colour of the strip on the hover, the focus and the drag.', 'Цвет полосы при наведении, фокусе и перетаскивании.', '悬停、聚焦与拖动时拖动条的颜色。')
];
