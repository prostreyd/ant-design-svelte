// Data of the Badge page. The API, semantic parts and token tables are checked against the source by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });

export const demos: DemoMeta[] = [
  { slug: 'basic', title: l('Basic', 'Базовый пример', '基本用法'), description: l('A number on the corner of an element. Zero is hidden unless <code>showZero</code> is set; a snippet in <code>count</code> replaces the red mark.', 'Число на углу элемента. Ноль скрыт, пока не задан <code>showZero</code>; snippet в <code>count</code> заменяет красный значок.', '元素角上的数字。数字为 0 时隐藏，除非设置 <code>showZero</code>；<code>count</code> 传入 snippet 可替换红色徽标。') },
  { slug: 'standalone', title: l('Standalone', 'Отдельно', '独立使用'), description: l('Without children the badge stands in the line, next to the text.', 'Без вложенного элемента значок стоит в строке рядом с текстом.', '没有子元素时，徽标独立显示在文字行内。') },
  { slug: 'overflow', title: l('Overflow count', 'Большие числа', '封顶数字'), description: l('A number over <code>overflowCount</code> (99 by default) is shown with a plus. The tooltip and a screen reader get the whole number.', 'Число больше <code>overflowCount</code> (по умолчанию 99) показано с плюсом. Подсказка и скринридер получают число целиком.', '超过 <code>overflowCount</code>（默认 99）的数字以加号显示。提示和读屏软件获得完整数字。') },
  { slug: 'dot', title: l('Dot', 'Точка', '小红点'), description: l('<code>dot</code> shows that there is something new, without a number. Give it a <code>title</code>: a dot alone says nothing to a screen reader.', '<code>dot</code> показывает, что есть новое, без числа. Задайте <code>title</code>: сама точка ничего не говорит скринридеру.', '<code>dot</code> 表示有新内容但不显示数字。请设置 <code>title</code>：单独的小红点对读屏软件没有意义。') },
  { slug: 'dynamic', title: l('Dynamic', 'Смена числа', '动态'), description: l('The digits that change roll; the mark grows when it comes and shrinks when it goes. The element under it does not move. With reduced motion the number just changes.', 'Изменившиеся цифры прокручиваются; значок вырастает при появлении и сжимается при уходе. Элемент под ним не двигается. При настройке «меньше движения» число просто меняется.', '变化的数字会滚动；徽标出现时放大、消失时缩小，其下的元素不会移动。开启“减少动态效果”时数字直接变化。') },
  { slug: 'link', title: l('Links and buttons', 'Ссылки и кнопки', '可点击'), description: l('The badge becomes part of the name of the link around it. <code>title</code> is read instead of the number; <code>null</code> removes the tooltip.', 'Значок становится частью имени ссылки вокруг него. <code>title</code> читается вместо числа; <code>null</code> убирает подсказку.', '徽标会成为外层链接名称的一部分。<code>title</code> 会代替数字被朗读；<code>null</code> 去掉提示。') },
  { slug: 'offset', title: l('Offset', 'Сдвиг', '偏移'), description: l('<code>offset</code> moves the mark from its corner: first towards the end of the line, then down. Numbers are pixels, strings keep their unit.', '<code>offset</code> сдвигает значок от угла: сначала к концу строки, потом вниз. Числа — пиксели, у строк своя единица.', '<code>offset</code> 使徽标偏离角落：先向行尾方向，再向下。数字为像素，字符串保留其单位。') },
  { slug: 'size', title: l('Size', 'Размер', '大小'), description: l('The number is 20 px high, or 14 px with <code>size="small"</code>.', 'Число высотой 20 px или 14 px при <code>size="small"</code>.', '数字高 20 px，设置 <code>size="small"</code> 时为 14 px。') },
  { slug: 'status', title: l('Status', 'Статусы', '状态点'), description: l('A dot in the color of a status, with a <code>text</code> after it or on the corner of an element. <code>processing</code> pulses.', 'Точка цвета статуса с текстом <code>text</code> после неё или на углу элемента. <code>processing</code> пульсирует.', '带状态颜色的圆点，可在其后显示 <code>text</code>，或位于元素角上。<code>processing</code> 会闪动。') },
  { slug: 'colorful', title: l('Colors', 'Цвета', '多彩徽标'), description: l('The 13 presets and any CSS color. The text is white, or black where white is hard to read; your own color in <code>styles.indicator</code> wins.', '13 готовых цветов и любой CSS-цвет. Текст белый, а где белый плохо виден, чёрный; ваш цвет в <code>styles.indicator</code> важнее.', '13 种预设颜色和任意 CSS 颜色。文字为白色，白色难以辨认时为黑色；<code>styles.indicator</code> 中自定义的颜色优先。') },
  { slug: 'ribbon', title: l('Ribbon', 'Лента', '缎带'), description: l('<code>BadgeRibbon</code> puts a strip with a short text on the corner of a card. A long text ends with an ellipsis.', '<code>BadgeRibbon</code> кладёт ленту с коротким текстом на угол карточки. Длинный текст обрезается многоточием.', '<code>BadgeRibbon</code> 在卡片角上放置一条带短文字的缎带。过长的文字以省略号结尾。') },
  { slug: 'semantic', title: l('Classes and styles', 'Классы и стили', '自定义类名与样式'), description: l('<code>classNames</code> and <code>styles</code> address the parts <code>root</code> and <code>indicator</code>, and <code>content</code> of a ribbon.', '<code>classNames</code> и <code>styles</code> адресуют части <code>root</code> и <code>indicator</code>, а у ленты ещё <code>content</code>.', '<code>classNames</code> 和 <code>styles</code> 对应 <code>root</code>、<code>indicator</code>，缎带还有 <code>content</code>。') }
];

const presets = 'pink, red, yellow, orange, cyan, green, blue, purple, geekblue, magenta, volcano, gold, lime';
const native = l('Native attributes (<code>id</code>, <code>data-*</code>, handlers) are forwarded to the root.', 'Нативные атрибуты (<code>id</code>, <code>data-*</code>, обработчики) пробрасываются в корень.', '原生属性（<code>id</code>、<code>data-*</code>、事件处理器）会透传到根元素。');
const classRow: ApiRow = { name: 'class', description: l('An additional CSS class for the root.', 'Дополнительный CSS-класс корня.', '根元素附加的 CSS 类名。'), type: 'string', default: '—' };
const styleRow: ApiRow = { name: 'style', description: l('Inline style of the root; <code>styles.root</code> is written after it.', 'Инлайн-стиль корня; <code>styles.root</code> записывается после него.', '根元素的内联样式；<code>styles.root</code> 写在其后。'), type: 'string', default: '—' };

export const apiRows: ApiRow[] = [
  { name: 'count', description: l('The number, a short text, or a snippet that replaces the mark. A string of digits counts as a number.', 'Число, короткий текст или snippet, заменяющий значок. Строка из цифр считается числом.', '数字、短文本，或替换徽标的 snippet。纯数字字符串按数字处理。'), type: 'number | string | Snippet', default: '—' },
  { name: 'overflowCount', description: l('A larger number is shown as <code>99+</code>.', 'Число больше этого показано как <code>99+</code>.', '超过该值的数字显示为 <code>99+</code>。'), type: 'number', default: '99' },
  { name: 'showZero', description: l('Shows the mark when <code>count</code> is <code>0</code>.', 'Показывает значок, когда <code>count</code> равен <code>0</code>.', '<code>count</code> 为 <code>0</code> 时也显示徽标。'), type: 'boolean', default: 'false' },
  { name: 'dot', description: l('A dot instead of the number. With <code>count={0}</code> it is hidden too, unless <code>showZero</code> is set.', 'Точка вместо числа. При <code>count={0}</code> тоже скрыта, если не задан <code>showZero</code>.', '以圆点代替数字。<code>count={0}</code> 时同样隐藏，除非设置 <code>showZero</code>。'), type: 'boolean', default: 'false' },
  { name: 'status', description: l('A dot in the color of a status; <code>processing</code> pulses. It does not recolor a number. A wrong value throws outside production.', 'Точка цвета статуса; <code>processing</code> пульсирует. Число не перекрашивает. Неверное значение вне production вызывает ошибку.', '状态颜色的圆点；<code>processing</code> 会闪动。不会改变数字的颜色。非生产环境下传入错误值会抛出异常。'), type: "'success' | 'processing' | 'default' | 'error' | 'warning'", default: '—' },
  { name: 'text', description: l('The text after a dot that stands alone.', 'Текст после точки, которая стоит отдельно.', '独立圆点之后的文字。'), type: 'string | Snippet', default: '—' },
  { name: 'color', description: l(`The fill: a preset (${presets}) or any CSS color. Without a <code>count</code> it draws a dot. The text is white, or black where white is below 3:1. A color the browser does not know, <code>currentColor</code> and <code>transparent</code> keep the default look.`, `Заливка: готовый цвет (${presets}) или любой CSS-цвет. Без <code>count</code> рисует точку. Текст белый, а где белый ниже 3:1, чёрный. Неизвестный браузеру цвет, <code>currentColor</code> и <code>transparent</code> оставляют вид по умолчанию.`, `填充色：预设颜色（${presets}）或任意 CSS 颜色。没有 <code>count</code> 时显示圆点。文字为白色，白色对比度低于 3:1 时为黑色。浏览器无法识别的颜色、<code>currentColor</code> 和 <code>transparent</code> 保持默认外观。`), type: 'string', default: '—' },
  { name: 'size', description: l('The size of the number: 20 px or 14 px. A wrong value throws outside production.', 'Размер числа: 20 px или 14 px. Неверное значение вне production вызывает ошибку.', '数字的大小：20 px 或 14 px。非生产环境下传入错误值会抛出异常。'), type: "'medium' | 'small'", default: "'medium'" },
  { name: 'offset', description: l('Moves the mark from its corner: <code>[towards the end of the line, down]</code>. A number is pixels, a string keeps its unit. Only with children.', 'Сдвигает значок от угла: <code>[к концу строки, вниз]</code>. Число — пиксели, у строки своя единица. Только с вложенным элементом.', '徽标相对角落的偏移：<code>[向行尾, 向下]</code>。数字为像素，字符串保留其单位。仅在有子元素时生效。'), type: 'readonly [number | string, number | string]', default: '—' },
  { name: 'title', description: l('The tooltip, and what a screen reader reads instead of the number; by default the whole number. <code>null</code> and <code>false</code> remove the tooltip, the number is still read.', 'Подсказка и то, что скринридер читает вместо числа; по умолчанию число целиком. <code>null</code> и <code>false</code> убирают подсказку, число по-прежнему читается.', '悬停提示，也是读屏软件代替数字朗读的内容；默认为完整数字。<code>null</code> 和 <code>false</code> 去掉提示，数字仍会被朗读。'), type: 'string | null | false', default: '—' },
  { name: 'children', description: l('The element that carries the mark. Without it the badge stands alone.', 'Элемент, на котором стоит значок. Без него значок стоит отдельно.', '承载徽标的元素。没有时徽标独立显示。'), type: 'Snippet', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts <code>root</code> and <code>indicator</code>.', 'Дополнительные классы для частей <code>root</code> и <code>indicator</code>.', '为 <code>root</code> 和 <code>indicator</code> 追加的类名。'), type: "Partial<Record<'root' | 'indicator', string>>", default: '—' },
  { name: 'styles', description: l('Inline styles for the same parts; they are written after the token-based values.', 'Инлайн-стили для тех же частей; записываются после значений из токенов.', '这些部分的内联样式，写在基于令牌的值之后。'), type: "Partial<Record<'root' | 'indicator', Record<string, string | number>>>", default: '—' },
  classRow,
  styleRow,
  { name: 'native attributes', description: native, type: 'HTMLAttributes<HTMLSpanElement>', default: '—' }
];

export const ribbonRows: ApiRow[] = [
  { name: 'text', description: l('The text of the ribbon. Without it no ribbon is drawn.', 'Текст ленты. Без него лента не рисуется.', '缎带的文字。没有文字时不显示缎带。'), type: 'string | Snippet', default: '—' },
  { name: 'color', description: l('The fill: a preset or any CSS color, as in <code>Badge</code>.', 'Заливка: готовый цвет или любой CSS-цвет, как у <code>Badge</code>.', '填充色：预设颜色或任意 CSS 颜色，与 <code>Badge</code> 相同。'), type: 'string', default: '—' },
  { name: 'placement', description: l('The side; it follows the direction of the text. A wrong value throws outside production.', 'Сторона; следует направлению текста. Неверное значение вне production вызывает ошибку.', '所在一侧，跟随文字方向。非生产环境下传入错误值会抛出异常。'), type: "'start' | 'end'", default: "'end'" },
  { name: 'children', description: l('The card under the ribbon.', 'Карточка под лентой.', '缎带下方的卡片。'), type: 'Snippet', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts <code>root</code>, <code>indicator</code> and <code>content</code>.', 'Дополнительные классы для частей <code>root</code>, <code>indicator</code> и <code>content</code>.', '为 <code>root</code>、<code>indicator</code> 和 <code>content</code> 追加的类名。'), type: "Partial<Record<'root' | 'indicator' | 'content', string>>", default: '—' },
  { name: 'styles', description: l('Inline styles for the same parts.', 'Инлайн-стили для тех же частей.', '这些部分的内联样式。'), type: "Partial<Record<'root' | 'indicator' | 'content', Record<string, string | number>>>", default: '—' },
  classRow,
  styleRow,
  { name: 'native attributes', description: native, type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

export interface PartRow { name: string; description: L10n }
export const partRows: PartRow[] = [
  { name: 'root', description: l('The box around the element: a <code>&lt;span&gt;</code>, or a <code>&lt;div&gt;</code> for <code>BadgeRibbon</code>.', 'Обёртка элемента: <code>&lt;span&gt;</code>, а у <code>BadgeRibbon</code> — <code>&lt;div&gt;</code>.', '元素的外层：<code>&lt;span&gt;</code>，<code>BadgeRibbon</code> 为 <code>&lt;div&gt;</code>。') },
  { name: 'indicator', description: l('The number, the dot or the ribbon.', 'Число, точка или лента.', '数字、圆点或缎带。') },
  { name: 'content', description: l('<code>BadgeRibbon</code> only: the text of the ribbon.', 'Только у <code>BadgeRibbon</code>: текст ленты.', '仅 <code>BadgeRibbon</code>：缎带的文字。') }
];

const t = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });

export const tokenRows: TokenRow[] = [
  t('--ads-badge-height', '20px', 'Height of the number.', 'Высота числа.', '数字徽标的高度。'),
  t('--ads-badge-height-sm', '14px', 'Height of the small number.', 'Высота маленького числа.', '小号数字徽标的高度。'),
  t('--ads-badge-padding-inline', '8px', 'Space at both sides of two characters and more.', 'Отступ по бокам от двух символов.', '两个及以上字符时的左右内边距。'),
  t('--ads-badge-font-size', '12px', 'Size of the number.', 'Размер цифр.', '数字的字号。'),
  t('--ads-badge-dot-size', '6px', 'Size of a dot.', 'Размер точки.', '圆点大小。'),
  t('--ads-badge-ring-width', '1px', 'Width of the ring that parts the mark from the element.', 'Толщина кольца, отделяющего значок от элемента.', '徽标与元素之间描边的宽度。'),
  t('--ads-badge-ring-color', 'var(--ads-color-bg-container)', 'Color of that ring.', 'Цвет этого кольца.', '该描边的颜色。'),
  t('--ads-badge-bg', 'var(--ads-color-danger-solid)', 'Fill of the mark with no color.', 'Заливка значка без цвета.', '未设置颜色时徽标的填充色。'),
  t('--ads-badge-color', 'var(--ads-color-text-inverse)', 'Text on that fill.', 'Текст на этой заливке.', '该填充色上的文字色。'),
  t('--ads-badge-mid-text', '#ffffff', 'Text on a CSS color on which white is between 3:1 and 4.5:1. Black with <code>tokens-accessible.css</code> and in the dark theme.', 'Текст на CSS-цвете, где белый между 3:1 и 4.5:1. С <code>tokens-accessible.css</code> и в тёмной теме чёрный.', '白色对比度介于 3:1 与 4.5:1 之间的 CSS 颜色上的文字色。使用 <code>tokens-accessible.css</code> 或深色主题时为黑色。'),
  t('--ads-badge-red-text', '#ffffff', 'Text on a preset; every preset has one. The fill is <code>--ads-tooltip-preset-red</code>.', 'Текст на готовом цвете; есть у каждого. Заливка — <code>--ads-tooltip-preset-red</code>.', '预设颜色上的文字色；每个预设各有一个。填充色为 <code>--ads-tooltip-preset-red</code>。'),
  t('--ads-badge-status-success', '#52c41a', 'Dot of a status; every status has one.', 'Точка статуса; есть у каждого статуса.', '状态圆点的颜色；每个状态各有一个。'),
  t('--ads-badge-text-gap', '8px', 'Space between a dot and its text.', 'Отступ между точкой и текстом.', '圆点与文字的间距。'),
  t('--ads-badge-text-font-size', '14px', 'Size of that text.', 'Размер этого текста.', '该文字的字号。'),
  t('--ads-badge-motion-duration', '0.3s', 'Duration of the roll, of the growth and of the shrinking.', 'Длительность прокрутки, появления и ухода.', '滚动、放大和缩小的时长。'),
  t('--ads-badge-ribbon-bg', 'var(--ads-color-primary-solid)', 'Fill of a ribbon with no color.', 'Заливка ленты без цвета.', '未设置颜色时缎带的填充色。'),
  t('--ads-badge-ribbon-color', 'var(--ads-color-text-inverse)', 'Text on that fill.', 'Текст на этой заливке.', '该填充色上的文字色。'),
  t('--ads-badge-ribbon-height', '22px', 'Height of a ribbon.', 'Высота ленты.', '缎带高度。'),
  t('--ads-badge-ribbon-top', '8px', 'Space above a ribbon.', 'Отступ над лентой.', '缎带距顶部的距离。'),
  t('--ads-badge-ribbon-overhang', '8px', 'How far a ribbon reaches past the card; the fold is as wide.', 'На сколько лента выходит за карточку; сгиб такой же ширины.', '缎带超出卡片的宽度；折角与之同宽。')
];
