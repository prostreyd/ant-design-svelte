// Data of the Skeleton page. The API, semantic parts and token tables are checked against the source by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });

export const demos: DemoMeta[] = [
  { slug: 'basic', title: l('Basic', 'Базовый пример', '基本用法'), description: l('A title and three lines, the last one shorter.', 'Заголовок и три строки, последняя короче.', '一个标题和三行文字，最后一行较短。') },
  { slug: 'avatar', title: l('With an avatar', 'С аватаром', '带头像'), description: l('<code>avatar</code> puts a large circle before the text. An object sets its <code>size</code> and <code>shape</code>; without a paragraph it is a square.', '<code>avatar</code> ставит перед текстом большой круг. Объект задаёт <code>size</code> и <code>shape</code>; без абзаца это квадрат.', '<code>avatar</code> 在文字前显示大号圆形。用对象设置 <code>size</code> 与 <code>shape</code>；没有段落时为方形。') },
  { slug: 'active', title: l('Active', 'Анимация', '动画效果'), description: l('<code>active</code> runs a light over the shapes. With reduced motion in the system it stops.', '<code>active</code> пускает по фигурам блик. При настройке системы «меньше движения» он останавливается.', '<code>active</code> 让光带扫过占位图形。系统开启“减少动态效果”时停止。') },
  { slug: 'lines', title: l('Title and lines', 'Заголовок и строки', '标题与段落'), description: l('A number is pixels, a string is used as it is. One <code>width</code> of <code>paragraph</code> is of the last line, an array goes line by line.', 'Число — пиксели, строка берётся как есть. Одна <code>width</code> в <code>paragraph</code> относится к последней строке, массив идёт по строкам.', '数字为像素，字符串原样使用。<code>paragraph</code> 的单个 <code>width</code> 只作用于最后一行，数组逐行设置。') },
  { slug: 'shapes', title: l('Button, avatar and input', 'Кнопка, аватар и поле', '按钮、头像与输入框'), description: l('Separate shapes with the height and the corners of the real <code>Button</code> and <code>Input</code>, so nothing moves when the control comes. All of them share one set of settings here.', 'Отдельные фигуры с высотой и углами настоящих <code>Button</code> и <code>Input</code>: когда контрол появится, ничего не сдвинется. Здесь у всех фигур общие настройки.', '独立的占位图形，高度与圆角和真实的 <code>Button</code>、<code>Input</code> 一致，控件出现时布局不会跳动。此处所有图形共用一组设置。') },
  { slug: 'node', title: l('Image and any shape', 'Картинка и любая фигура', '图像与自定义节点'), description: l('<code>SkeletonImage</code> stands for a picture. <code>SkeletonNode</code> is a box for anything else: set its size in <code>style</code> and put an icon inside.', '<code>SkeletonImage</code> заменяет картинку. <code>SkeletonNode</code> — блок для всего остального: размер задаёт <code>style</code>, внутрь можно положить иконку.', '<code>SkeletonImage</code> 代表图片。<code>SkeletonNode</code> 用于其他内容：以 <code>style</code> 设置大小，内部可放图标。') },
  { slug: 'loading', title: l('Loaded content', 'Загруженное содержимое', '包含子组件'), description: l('The children are shown when <code>loading</code> is <code>false</code>. Mark the region with <code>aria-busy</code>: the skeleton says nothing to a screen reader.', 'Содержимое видно, когда <code>loading</code> равен <code>false</code>. Область отметьте <code>aria-busy</code>: сама заготовка ничего не говорит скринридеру.', '<code>loading</code> 为 <code>false</code> 时显示子内容。请用 <code>aria-busy</code> 标记该区域：骨架屏本身不会被读屏软件朗读。') },
  { slug: 'list', title: l('List', 'Список', '列表'), description: l('One skeleton for every item of a list. A <code>min-height</code> of the item keeps the list in place when it is loaded.', 'По одной заготовке на каждый элемент списка. <code>min-height</code> элемента держит список на месте, когда он загрузится.', '列表的每一项各有一个骨架屏。为列表项设置 <code>min-height</code>，加载完成后列表不会移动。') },
  { slug: 'semantic', title: l('Classes and styles', 'Классы и стили', '自定义类名与样式'), description: l('<code>classNames</code> and <code>styles</code> address the parts of <code>Skeleton</code>. The separate shapes are one element: <code>class</code> and <code>style</code> are enough.', '<code>classNames</code> и <code>styles</code> адресуют части <code>Skeleton</code>. Отдельные фигуры — это один элемент, им хватает <code>class</code> и <code>style</code>.', '<code>classNames</code> 与 <code>styles</code> 作用于 <code>Skeleton</code> 的各个部分。独立图形只有一个元素，用 <code>class</code> 与 <code>style</code> 即可。') }
];

const classRow: ApiRow = { name: 'class', description: l('An additional CSS class for the root.', 'Дополнительный CSS-класс корня.', '根元素附加的 CSS 类名。'), type: 'string', default: '—' };
const shapeStyleRow: ApiRow = { name: 'style', description: l('Inline style, for another width or height.', 'Инлайн-стиль, например другая ширина или высота.', '内联样式，可用于设置其他宽高。'), type: 'string', default: '—' };
const spanRow: ApiRow = { name: 'native attributes', description: l('Native attributes (<code>id</code>, <code>data-*</code>, handlers) are forwarded to the element.', 'Нативные атрибуты (<code>id</code>, <code>data-*</code>, обработчики) пробрасываются в элемент.', '原生属性（<code>id</code>、<code>data-*</code>、事件处理器）会透传到元素。'), type: 'HTMLAttributes<HTMLSpanElement>', default: '—' };

export const apiRows: ApiRow[] = [
  { name: 'loading', description: l('Shows the skeleton; <code>false</code> shows the children in its place.', 'Показывает заготовку; <code>false</code> показывает вместо неё содержимое.', '显示骨架屏；为 <code>false</code> 时显示子内容。'), type: 'boolean', default: 'true' },
  { name: 'active', description: l('A light runs over the shapes.', 'По фигурам бежит блик.', '光带扫过占位图形。'), type: 'boolean', default: 'false' },
  { name: 'avatar', description: l('An avatar before the text. <code>size</code>: a keyword or a number of pixels, <code>large</code> by default; <code>shape</code>: a circle, or a square beside a title with no paragraph. A wrong value throws outside production.', 'Аватар перед текстом. <code>size</code>: ключевое слово или число пикселей, по умолчанию <code>large</code>; <code>shape</code>: круг, а рядом с заголовком без абзаца квадрат. Неверное значение вне production вызывает ошибку.', '文字前的头像。<code>size</code> 为关键字或像素数，默认 <code>large</code>；<code>shape</code> 默认为圆形，仅有标题而无段落时为方形。非生产环境下传入错误值会抛出异常。'), type: "boolean | { size?: SkeletonSize | number; shape?: 'circle' | 'square' }", default: 'false' },
  { name: 'title', description: l('The first line. Its width by default: 38 %, 50 % beside an avatar, 100 % without a paragraph.', 'Первая строка. Её ширина по умолчанию: 38 %, рядом с аватаром 50 %, без абзаца 100 %.', '第一行。默认宽度为 38%，有头像时为 50%，无段落时为 100%。'), type: 'boolean | { width?: number | string }', default: 'true' },
  { name: 'paragraph', description: l('The lines of text: 3, or 2 with an avatar or without a title. One <code>width</code> is of the last line, an array goes line by line; <code>rows</code> alone sets the number of lines. A wrong value throws outside production.', 'Строки текста: 3, а с аватаром или без заголовка 2. Одна <code>width</code> относится к последней строке, массив идёт по строкам; число строк задаёт только <code>rows</code>. Неверное значение вне production вызывает ошибку.', '文字行：默认 3 行，有头像或无标题时为 2 行。单个 <code>width</code> 作用于最后一行，数组逐行设置；行数只由 <code>rows</code> 决定。非生产环境下传入错误值会抛出异常。'), type: 'boolean | { rows?: number; width?: number | string | (number | string)[] }', default: 'true' },
  { name: 'round', description: l('Fully rounded ends of the title and the lines.', 'Полностью скруглённые концы заголовка и строк.', '标题与段落两端为完整圆角。'), type: 'boolean', default: 'false' },
  { name: 'children', description: l('The loaded content. It is not mounted while the skeleton is shown.', 'Загруженное содержимое. Пока видна заготовка, оно не монтируется.', '加载完成后的内容。显示骨架屏时不会挂载。'), type: 'Snippet', default: '—' },
  { name: 'classNames', description: l('Extra classes for the parts.', 'Дополнительные классы для частей.', '为各部分追加的类名。'), type: "Partial<Record<'root' | 'header' | 'section' | 'avatar' | 'title' | 'paragraph', string>>", default: '—' },
  { name: 'styles', description: l('Inline styles for the same parts; they are written after the token-based values.', 'Инлайн-стили для тех же частей; записываются после значений из токенов.', '这些部分的内联样式，写在基于令牌的值之后。'), type: "Partial<Record<'root' | 'header' | 'section' | 'avatar' | 'title' | 'paragraph', Record<string, string | number>>>", default: '—' },
  classRow,
  { name: 'style', description: l('Inline style of the root; <code>styles.root</code> is written after it.', 'Инлайн-стиль корня; <code>styles.root</code> записывается после него.', '根元素的内联样式；<code>styles.root</code> 写在其后。'), type: 'string', default: '—' },
  { name: 'native attributes', description: l('Native attributes (<code>id</code>, <code>data-*</code>, handlers) are forwarded to the root. <code>title</code> is taken by the prop of that name.', 'Нативные атрибуты (<code>id</code>, <code>data-*</code>, обработчики) пробрасываются в корень. <code>title</code> занят одноимённым пропсом.', '原生属性（<code>id</code>、<code>data-*</code>、事件处理器）会透传到根元素。<code>title</code> 已被同名属性占用。'), type: 'HTMLAttributes<HTMLDivElement>', default: '—' }
];

export const buttonRows: ApiRow[] = [
  { name: 'active', description: l('A light runs over the shape.', 'По фигуре бежит блик.', '光带扫过图形。'), type: 'boolean', default: 'false' },
  { name: 'size', description: l('The height of a Button of the same size: 40, 32 or 24 px. <code>middle</code> and <code>default</code> are aliases of <code>medium</code>. A wrong value throws outside production.', 'Высота Button того же размера: 40, 32 или 24 px. <code>middle</code> и <code>default</code> — синонимы <code>medium</code>. Неверное значение вне production вызывает ошибку.', '与同尺寸的 Button等高：40、32 或 24 px。<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。非生产环境下传入错误值会抛出异常。'), type: "'large' | 'medium' | 'middle' | 'small' | 'default'", default: "'medium'" },
  { name: 'shape', description: l('<code>round</code> has round ends; <code>circle</code> and <code>square</code> are as wide as they are high. A wrong value throws outside production.', '<code>round</code> — с круглыми концами; <code>circle</code> и <code>square</code> одинаковы в ширину и высоту. Неверное значение вне production вызывает ошибку.', '<code>round</code> 两端为圆角；<code>circle</code> 与 <code>square</code> 宽高相等。非生产环境下传入错误值会抛出异常。'), type: "'default' | 'circle' | 'round' | 'square'", default: "'default'" },
  { name: 'block', description: l('As wide as the container.', 'На всю ширину контейнера.', '宽度撑满容器。'), type: 'boolean', default: 'false' },
  classRow,
  shapeStyleRow,
  spanRow
];

export const avatarRows: ApiRow[] = [
  { name: 'active', description: l('A light runs over the shape.', 'По фигуре бежит блик.', '光带扫过图形。'), type: 'boolean', default: 'false' },
  { name: 'size', description: l('40, 32 or 24 px, or a number of pixels. <code>middle</code> and <code>default</code> are aliases of <code>medium</code>. A wrong value throws outside production.', '40, 32 или 24 px либо число пикселей. <code>middle</code> и <code>default</code> — синонимы <code>medium</code>. Неверное значение вне production вызывает ошибку.', '40、32、24 px，或像素数。<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。非生产环境下传入错误值会抛出异常。'), type: "'large' | 'medium' | 'middle' | 'small' | 'default' | number", default: "'medium'" },
  { name: 'shape', description: l('A circle or a square. A wrong value throws outside production.', 'Круг или квадрат. Неверное значение вне production вызывает ошибку.', '圆形或方形。非生产环境下传入错误值会抛出异常。'), type: "'circle' | 'square'", default: "'circle'" },
  classRow,
  shapeStyleRow,
  spanRow
];

export const inputRows: ApiRow[] = [
  { name: 'active', description: l('A light runs over the shape.', 'По фигуре бежит блик.', '光带扫过图形。'), type: 'boolean', default: 'false' },
  { name: 'size', description: l('The height of an Input of the same size: 40, 32 or 24 px. <code>middle</code> and <code>default</code> are aliases of <code>medium</code>. A wrong value throws outside production.', 'Высота Input того же размера: 40, 32 или 24 px. <code>middle</code> и <code>default</code> — синонимы <code>medium</code>. Неверное значение вне production вызывает ошибку.', '与同尺寸的 Input等高：40、32 或 24 px。<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。非生产环境下传入错误值会抛出异常。'), type: "'large' | 'medium' | 'middle' | 'small' | 'default'", default: "'medium'" },
  { name: 'block', description: l('As wide as the container.', 'На всю ширину контейнера.', '宽度撑满容器。'), type: 'boolean', default: 'false' },
  classRow,
  shapeStyleRow,
  spanRow
];

export const imageRows: ApiRow[] = [
  { name: 'active', description: l('A light runs over the shape.', 'По фигуре бежит блик.', '光带扫过图形。'), type: 'boolean', default: 'false' },
  classRow,
  shapeStyleRow,
  spanRow
];

export const nodeRows: ApiRow[] = [
  { name: 'active', description: l('A light runs over the shape.', 'По фигуре бежит блик.', '光带扫过图形。'), type: 'boolean', default: 'false' },
  { name: 'children', description: l('What stands in the middle, an icon for one. Hidden from screen readers; no controls here.', 'То, что стоит в середине, например иконка. Скрыто от скринридера; контролы сюда не кладут.', '位于中央的内容，例如图标。对读屏软件隐藏；请勿放置可交互控件。'), type: 'Snippet', default: '—' },
  classRow,
  shapeStyleRow,
  spanRow
];

export interface PartRow { name: string; description: L10n }
export const partRows: PartRow[] = [
  { name: 'root', description: l('The box around everything.', 'Внешний блок.', '最外层容器。') },
  { name: 'header', description: l('The place of the avatar.', 'Место аватара.', '头像所在区域。') },
  { name: 'section', description: l('The place of the title and the lines.', 'Место заголовка и строк.', '标题与段落所在区域。') },
  { name: 'avatar', description: l('The avatar.', 'Аватар.', '头像。') },
  { name: 'title', description: l('The title.', 'Заголовок.', '标题。') },
  { name: 'paragraph', description: l('The box of the lines.', 'Блок строк.', '段落行的容器。') }
];

const t = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });

export const tokenRows: TokenRow[] = [
  t('--ads-skeleton-color', 'rgba(0, 0, 0, 0.06)', 'Fill of the shapes.', 'Заливка фигур.', '占位图形的填充色。'),
  t('--ads-skeleton-color-highlight', 'rgba(0, 0, 0, 0.1)', 'The light of <code>active</code>, over the fill.', 'Блик <code>active</code> поверх заливки.', '<code>active</code> 的光带，叠加在填充色之上。'),
  t('--ads-skeleton-radius', '4px', 'Corners of the title and the lines, of the image and the node.', 'Углы заголовка, строк, картинки и <code>SkeletonNode</code>.', '标题、段落行、图像与节点的圆角。'),
  t('--ads-skeleton-title-height', '16px', 'Height of the title.', 'Высота заголовка.', '标题高度。'),
  t('--ads-skeleton-title-gap', '24px', 'Space between the title and the lines.', 'Отступ между заголовком и строками.', '标题与段落的间距。'),
  t('--ads-skeleton-line-height', '16px', 'Height of a line.', 'Высота строки.', '每行的高度。'),
  t('--ads-skeleton-line-gap', '16px', 'Space between lines.', 'Отступ между строками.', '行间距。'),
  t('--ads-skeleton-avatar-gap', '16px', 'Space between the avatar and the text.', 'Отступ между аватаром и текстом.', '头像与文字的间距。'),
  t('--ads-skeleton-avatar-title-offset', '12px', 'How much lower the title starts beside an avatar.', 'На сколько ниже начинается заголовок рядом с аватаром.', '有头像时标题下移的距离。'),
  t('--ads-skeleton-avatar-title-gap', '28px', 'Space under the title beside an avatar.', 'Отступ под заголовком рядом с аватаром.', '有头像时标题下方的间距。'),
  t('--ads-skeleton-image-size', '96px', 'Width and height of <code>SkeletonImage</code> and <code>SkeletonNode</code>.', 'Ширина и высота <code>SkeletonImage</code> и <code>SkeletonNode</code>.', '<code>SkeletonImage</code> 与 <code>SkeletonNode</code> 的宽高。'),
  t('--ads-skeleton-image-icon-size', '48px', 'Size of the drawing of <code>SkeletonImage</code>.', 'Размер рисунка <code>SkeletonImage</code>.', '<code>SkeletonImage</code> 中图案的大小。'),
  t('--ads-skeleton-image-color', 'rgba(0, 0, 0, 0.25)', 'Color of that drawing and of the content of <code>SkeletonNode</code>.', 'Цвет этого рисунка и содержимого <code>SkeletonNode</code>.', '该图案及 <code>SkeletonNode</code> 内容的颜色。'),
  t('--ads-skeleton-motion-duration', '1.4s', 'Time of one run of the light.', 'Время одного прохода блика.', '光带扫过一次的时长。')
];
