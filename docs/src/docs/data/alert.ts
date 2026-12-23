// Data of the Alert page. The API, semantic parts and token tables are checked against the source by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });

export const demos: DemoMeta[] = [
  { slug: 'types', title: l('Types', 'Типы', '类型'), description: l('Four types: <code>success</code>, <code>info</code>, <code>warning</code> and <code>error</code>. <code>showIcon</code> adds the mark of the type.', 'Четыре типа: <code>success</code>, <code>info</code>, <code>warning</code> и <code>error</code>. <code>showIcon</code> добавляет значок типа.', '四种类型：<code>success</code>、<code>info</code>、<code>warning</code> 和 <code>error</code>。<code>showIcon</code> 显示对应类型的图标。') },
  { slug: 'description', title: l('With a description', 'С описанием', '带描述'), description: l('<code>description</code> adds a text under the title and makes the box larger. A snippet can hold a link.', '<code>description</code> добавляет текст под заголовком и делает блок крупнее. В сниппет можно положить ссылку.', '<code>description</code> 在标题下方添加说明文字，并使用更大的布局。片段中可以放置链接。') },
  { slug: 'icon', title: l('Your own icon', 'Свой значок', '自定义图标'), description: l('<code>icon</code> takes a snippet or a text and is drawn only with <code>showIcon</code>. It is hidden from a screen reader.', '<code>icon</code> принимает сниппет или текст и виден только вместе с <code>showIcon</code>. От скринридера он скрыт.', '<code>icon</code> 接受片段或文本，仅在设置 <code>showIcon</code> 时显示，并对读屏软件隐藏。') },
  { slug: 'closable', title: l('Closing', 'Закрытие', '可关闭'), description: l('With <code>closable</code> the alert removes itself. <code>event.preventDefault()</code> in <code>onclose</code> keeps it; <code>onafterclose</code> runs once it is gone.', 'С <code>closable</code> блок убирает себя сам. <code>event.preventDefault()</code> в <code>onclose</code> оставляет его на месте; <code>onafterclose</code> вызывается, когда он исчез.', '设置 <code>closable</code> 后提示会自行移除。在 <code>onclose</code> 中调用 <code>event.preventDefault()</code> 可以保留它；<code>onafterclose</code> 在其消失后调用。') },
  { slug: 'close-button', title: l('The close button', 'Кнопка закрытия', '关闭按钮'), description: l('An object in <code>closable</code> replaces the cross with a text or an icon, names the button or disables it.', 'Объект в <code>closable</code> заменяет крестик текстом или значком, даёт кнопке имя или отключает её.', '在 <code>closable</code> 中传入对象，可以用文本或图标替换叉号、为按钮命名或将其禁用。') },
  { slug: 'action', title: l('Actions', 'Действия', '操作'), description: l('<code>action</code> puts buttons after the text, before the cross.', '<code>action</code> ставит кнопки после текста, перед крестиком.', '<code>action</code> 将按钮放在文本之后、叉号之前。') },
  { slug: 'banner', title: l('Banner', 'Баннер', '顶部公告'), description: l('<code>banner</code> is a strip for the top of a page: no border, no rounded corners, a warning with an icon by default.', '<code>banner</code> — полоса для верха страницы: без рамки и скруглений, по умолчанию предупреждение со значком.', '<code>banner</code> 用于页面顶部：无边框、无圆角，默认是带图标的警告。') },
  { slug: 'variant', title: l('No border', 'Без рамки', '填充样式'), description: l('<code>variant="filled"</code> hides the border; the size stays the same.', '<code>variant="filled"</code> скрывает рамку, размер не меняется.', '<code>variant="filled"</code> 隐藏边框，尺寸保持不变。') },
  { slug: 'speech', title: l('For a screen reader', 'Для скринридера', '读屏软件'), description: l('A hidden word names the type before the text; <code>labels</code> changes it. Your own <code>role</code> replaces the default one.', 'Невидимое слово называет тип перед текстом; <code>labels</code> его меняет. Свой <code>role</code> заменяет роль по умолчанию.', '文本前有一个隐藏的词说明类型，可用 <code>labels</code> 修改。自定义的 <code>role</code> 会替换默认角色。') },
  { slug: 'global', title: l('Global settings', 'Глобальные настройки', '全局配置'), description: l('The key <code>alert</code> of <code>ConfigProvider</code> sets the look, the close button and the icon of each type for every alert inside.', 'Ключ <code>alert</code> у <code>ConfigProvider</code> задаёт вид, кнопку закрытия и значок каждого типа для всех блоков внутри.', '<code>ConfigProvider</code> 的 <code>alert</code> 键为内部所有提示设置外观、关闭按钮和各类型的图标。') },
  { slug: 'error-boundary', title: l('When content fails', 'Если содержимое упало', '内容渲染失败时'), description: l('Content in <code>AlertErrorBoundary</code> that fails while it is drawn is replaced by an error alert; the rest of the page keeps working.', 'Содержимое <code>AlertErrorBoundary</code>, которое упало при отрисовке, заменяется блоком с ошибкой; остальная страница продолжает работать.', '<code>AlertErrorBoundary</code> 中渲染失败的内容会被错误提示替换，页面其余部分继续工作。') },
  { slug: 'semantic', title: l('Classes and styles', 'Классы и стили', '自定义类名与样式'), description: l('<code>classNames</code> and <code>styles</code> address the seven parts; <code>class</code> and <code>style</code> go to the root.', '<code>classNames</code> и <code>styles</code> обращаются к семи частям; <code>class</code> и <code>style</code> попадают в корень.', '<code>classNames</code> 与 <code>styles</code> 作用于七个部分；<code>class</code> 与 <code>style</code> 作用于根元素。') }
];

const CONTENT = 'string | number | Snippet';
const PARTS = "'root' | 'icon' | 'section' | 'title' | 'description' | 'actions' | 'close'";

export const apiRows: ApiRow[] = [
  { name: 'type', description: l('What the alert says: its colors, icon, role and hidden type word. Default <code>info</code>, with <code>banner</code> <code>warning</code>. A wrong value throws outside production.', 'О чём сообщает блок: цвета, значок, роль и невидимое слово типа. По умолчанию <code>info</code>, с <code>banner</code> — <code>warning</code>. Неверное значение вне production вызывает ошибку.', '提示的类型：决定颜色、图标、角色和隐藏的类型词。默认为 <code>info</code>，设置 <code>banner</code> 时为 <code>warning</code>。在非生产环境中，错误的值会抛出错误。'), type: "'success' | 'info' | 'warning' | 'error'", default: '—' },
  { name: 'title', description: l('The main text.', 'Основной текст.', '主要文本。'), type: CONTENT, default: '—' },
  { name: 'description', description: l('More text under the title; switches to the larger layout.', 'Текст под заголовком; включает крупную раскладку.', '标题下方的说明文字，会启用更大的布局。'), type: CONTENT, default: '—' },
  { name: 'showIcon', description: l('Shows the icon. Without it: off, with <code>banner</code> on.', 'Показывает значок. Если не задан: выключен, с <code>banner</code> включён.', '显示图标。未设置时不显示，设置 <code>banner</code> 时显示。'), type: 'boolean', default: '—' },
  { name: 'icon', description: l('Replaces the icon of the type; drawn only with <code>showIcon</code>.', 'Заменяет значок типа; виден только с <code>showIcon</code>.', '替换类型图标，仅在设置 <code>showIcon</code> 时显示。'), type: CONTENT, default: '—' },
  { name: 'action', description: l('Buttons or links after the text. They take at most half of the width and wrap.', 'Кнопки или ссылки после текста. Занимают не больше половины ширины и переносятся.', '文本之后的按钮或链接，最多占一半宽度，超出时换行。'), type: CONTENT, default: '—' },
  { name: 'banner', description: l('A strip for the top of a page, without a border and rounded corners.', 'Полоса для верха страницы, без рамки и скруглений.', '用于页面顶部的公告条，无边框和圆角。'), type: 'boolean', default: 'false' },
  { name: 'variant', description: l('<code>filled</code> hides the border. Default <code>outlined</code>, or the value of ConfigProvider. A wrong value throws outside production.', '<code>filled</code> скрывает рамку. По умолчанию <code>outlined</code> или значение из ConfigProvider. Неверное значение вне production вызывает ошибку.', '<code>filled</code> 隐藏边框。默认为 <code>outlined</code> 或 ConfigProvider 中的值。在非生产环境中，错误的值会抛出错误。'), type: "'outlined' | 'filled'", default: '—' },
  { name: 'closable', description: l('Shows the close button; an object also sets it up, see the table below. Off by default.', 'Показывает кнопку закрытия; объект ещё и настраивает её, см. таблицу ниже. По умолчанию выключено.', '显示关闭按钮；传入对象可进行设置，见下表。默认关闭。'), type: 'boolean | AlertClosable', default: '—' },
  { name: 'onclose', description: l('The close button was pressed. <code>event.preventDefault()</code> keeps the alert.', 'Нажата кнопка закрытия. <code>event.preventDefault()</code> оставляет блок на месте.', '点击关闭按钮时调用。<code>event.preventDefault()</code> 可保留提示。'), type: '(event: MouseEvent) => void', default: '—' },
  { name: 'onafterclose', description: l('The alert has left the page, after the animation. The place to move the focus.', 'Блок исчез со страницы, анимация закончилась. Здесь можно перевести фокус.', '动画结束且提示已从页面移除后调用。可在此处移动焦点。'), type: '() => void', default: '—' },
  { name: 'labels', description: l('The hidden type words; <code>\'\'</code> removes one. By default they come from the language of ConfigProvider, else are English.', 'Невидимые слова типов; <code>\'\'</code> убирает слово. По умолчанию берутся из языка ConfigProvider, иначе английские.', '隐藏的类型词；<code>\'\'</code> 可将其去除。默认取自 ConfigProvider 的语言，否则为英文。'), type: 'Partial<Record<AlertType, string>>', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts.', 'Дополнительные классы частей.', '为各部分追加的类名。'), type: `Partial<Record<${PARTS}, string>>`, default: '—' },
  { name: 'styles', description: l('Inline styles for the parts. Property names are kebab-case or custom properties, numbers are written as they are.', 'Инлайн-стили частей. Имена свойств — kebab-case или пользовательские свойства, числа пишутся как есть.', '各部分的内联样式。属性名使用 kebab-case 或自定义属性，数字原样输出。'), type: `Partial<Record<${PARTS}, Record<string, string | number>>>`, default: '—' },
  { name: 'class', description: l('An additional CSS class for the root.', 'Дополнительный CSS-класс корня.', '根元素附加的 CSS 类名。'), type: 'string', default: '—' },
  { name: 'style', description: l('Inline style of the root; <code>styles.root</code> is written after it.', 'Инлайн-стиль корня; <code>styles.root</code> записывается после него.', '根元素的内联样式；<code>styles.root</code> 写在其后。'), type: 'string', default: '—' },
  { name: 'native attributes', description: l('Native attributes (<code>id</code>, <code>data-*</code>, <code>aria-*</code>, handlers) go to the root <code>&lt;div&gt;</code>. Your own <code>role</code> wins.', 'Нативные атрибуты (<code>id</code>, <code>data-*</code>, <code>aria-*</code>, обработчики) попадают в корневой <code>&lt;div&gt;</code>. Свой <code>role</code> сильнее.', '原生属性（<code>id</code>、<code>data-*</code>、<code>aria-*</code>、事件处理器）会透传到根 <code>&lt;div&gt;</code>。自定义的 <code>role</code> 优先。'), type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

/** The fields of the object that `closable` takes. */
export const closableRows: ApiRow[] = [
  { name: 'closeIcon', description: l('Replaces the cross. A text is also the name of the button.', 'Заменяет крестик. Текст становится и именем кнопки.', '替换叉号。文本同时作为按钮的名称。'), type: CONTENT, default: '—' },
  { name: 'disabled', description: l('The button is shown and does nothing.', 'Кнопка видна, но не работает.', '显示按钮但不起作用。'), type: 'boolean', default: 'false' },
  { name: 'aria-label', description: l('The name of the button. Without it: the text of <code>closeIcon</code>, else <code>Close</code> in the language of ConfigProvider.', 'Имя кнопки. Если не задано: текст <code>closeIcon</code>, иначе <code>Close</code> на языке ConfigProvider.', '按钮的名称。未设置时使用 <code>closeIcon</code> 的文本，否则为 ConfigProvider 语言下的 <code>Close</code>。'), type: 'string', default: '—' }
];

export const boundaryRows: ApiRow[] = [
  { name: 'title', description: l('The title of the alert. Without it: the message of the error.', 'Заголовок блока. Если не задан: текст ошибки.', '提示的标题。未设置时为错误的消息。'), type: CONTENT, default: '—' },
  { name: 'description', description: l('The description. Without it: the stack of the error outside production, in a box that scrolls; nothing in production.', 'Описание. Если не задано: стек ошибки вне production, в блоке с прокруткой; в production ничего.', '提示的描述。未设置时，非生产环境在可滚动区域中显示错误堆栈，生产环境不显示。'), type: CONTENT, default: '—' },
  { name: 'onerror', description: l('Called with the error and with a function that draws the content again.', 'Получает ошибку и функцию, которая рисует содержимое заново.', '调用时传入错误以及重新渲染内容的函数。'), type: '(error: unknown, reset: () => void) => void', default: '—' },
  { name: 'children', description: l('The content that is watched.', 'Содержимое, за которым следит компонент.', '受监控的内容。'), type: 'Snippet', default: '—' }
];

export interface PartRow { name: string; description: L10n }
export const partRows: PartRow[] = [
  { name: 'root', description: l('The box.', 'Весь блок.', '整个提示框。') },
  { name: 'icon', description: l('The icon, with <code>showIcon</code>.', 'Значок, если задан <code>showIcon</code>.', '图标，设置 <code>showIcon</code> 时存在。') },
  { name: 'section', description: l('The title and the description together.', 'Заголовок вместе с описанием.', '标题与描述的容器。') },
  { name: 'title', description: l('The title.', 'Заголовок.', '标题。') },
  { name: 'description', description: l('The description.', 'Описание.', '描述。') },
  { name: 'actions', description: l('The place of <code>action</code>.', 'Место для <code>action</code>.', '<code>action</code> 所在的位置。') },
  { name: 'close', description: l('The close button.', 'Кнопка закрытия.', '关闭按钮。') }
];

const t = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });
const colors = (type: string, bg: string, border: string, icon: string): TokenRow[] => [
  t(`--ads-alert-${type}-bg`, bg, `Background of <code>${type}</code>.`, `Фон <code>${type}</code>.`, `<code>${type}</code> 的背景色。`),
  t(`--ads-alert-${type}-border`, border, `Border of <code>${type}</code>.`, `Рамка <code>${type}</code>.`, `<code>${type}</code> 的边框色。`),
  t(`--ads-alert-${type}-icon`, icon, `Icon of <code>${type}</code>.`, `Значок <code>${type}</code>.`, `<code>${type}</code> 的图标色。`)
];

export const tokenRows: TokenRow[] = [
  t('--ads-alert-padding', '8px 12px', 'Padding.', 'Внутренние отступы.', '内边距。'),
  t('--ads-alert-with-description-padding', '20px 24px', 'Padding with a description.', 'Внутренние отступы с описанием.', '带描述时的内边距。'),
  t('--ads-alert-radius', '8px', 'Rounding of the corners.', 'Скругление углов.', '圆角。'),
  t('--ads-alert-text-color', 'var(--ads-color-text)', 'Color of the texts.', 'Цвет текста.', '文本颜色。'),
  t('--ads-alert-icon-size', '14px', 'Size of the icon.', 'Размер значка.', '图标尺寸。'),
  t('--ads-alert-icon-gap', '8px', 'Space between the icon and the text.', 'Промежуток между значком и текстом.', '图标与文本的间距。'),
  t('--ads-alert-with-description-icon-size', '24px', 'Size of the icon with a description.', 'Размер значка с описанием.', '带描述时的图标尺寸。'),
  t('--ads-alert-with-description-icon-gap', '12px', 'Space between the icon and the text with a description.', 'Промежуток между значком и текстом с описанием.', '带描述时图标与文本的间距。'),
  t('--ads-alert-title-size', '16px', 'Font size of the title with a description.', 'Размер шрифта заголовка с описанием.', '带描述时的标题字号。'),
  t('--ads-alert-title-gap', '8px', 'Space between the title and the description.', 'Промежуток между заголовком и описанием.', '标题与描述的间距。'),
  t('--ads-alert-actions-gap', '8px', 'Space before the actions and before the close button.', 'Промежуток перед действиями и перед кнопкой закрытия.', '操作区与关闭按钮之前的间距。'),
  t('--ads-alert-close-size', '12px', 'Size of the cross. The press area is at least 24 px.', 'Размер крестика. Область нажатия не меньше 24 px.', '叉号尺寸。点击区域至少 24 px。'),
  t('--ads-alert-close-color', 'rgba(0, 0, 0, 0.45)', 'Color of the cross.', 'Цвет крестика.', '叉号颜色。'),
  t('--ads-alert-close-color-hover', 'rgba(0, 0, 0, 0.88)', 'Color of the cross under a mouse.', 'Цвет крестика под мышью.', '鼠标悬停时的叉号颜色。'),
  ...colors('success', '#f6ffed', '#b7eb8f', '#52c41a'),
  ...colors('info', '#e6f4ff', '#91caff', '#1677ff'),
  ...colors('warning', '#fffbe6', '#ffe58f', '#faad14'),
  ...colors('error', '#fff2f0', '#ffccc7', '#ff4d4f')
];
