// Data of the Space page. The API and token tables are checked against the sources by tests/docs.
import type { ApiRow, DemoMeta, L10n, TokenRow } from './button.ts';

const l = (en: string, ru: string, zh: string): L10n => ({ en, ru, zh });
const demo = (slug: string, title: L10n, description: L10n): DemoMeta => ({ slug, title, description, column: true });
const row = (name: string, description: L10n, type: string, def = '—'): ApiRow => ({ name, description, type, default: def });

export const demos: DemoMeta[] = [
  demo('basic', l('Basic', 'Базовый пример', '基本用法'),
    l('A <code>Space</code> puts an equal gap between its elements.', '<code>Space</code> ставит равный промежуток между элементами.', '<code>Space</code> 让元素之间保持相同的间距。')),
  demo('vertical', l('Vertical', 'Вертикально', '垂直排列'),
    l('<code>vertical</code> (or <code>orientation="vertical"</code>) makes a column. An element keeps its own width; a <code>SpaceItem</code> fills the width of the column.',
      '<code>vertical</code> (или <code>orientation="vertical"</code>) делает колонку. Элемент сохраняет свою ширину, а <code>SpaceItem</code> занимает всю ширину колонки.',
      '<code>vertical</code>（或 <code>orientation="vertical"</code>）改为纵向排列。元素保持自身宽度，<code>SpaceItem</code> 则占满整列宽度。')),
  demo('size', l('Size', 'Размер промежутка', '间距大小'),
    l('<code>size</code>: <code>small</code> (8px, the default), <code>medium</code> (16px), <code>large</code> (24px) or a number of pixels.',
      '<code>size</code>: <code>small</code> (8px, по умолчанию), <code>medium</code> (16px), <code>large</code> (24px) или число пикселей.',
      '<code>size</code>：<code>small</code>（8px，默认）、<code>medium</code>（16px）、<code>large</code>（24px）或像素数值。')),
  demo('align', l('Align', 'Выравнивание', '对齐方式'),
    l('<code>align</code> places the elements across the row: <code>start</code>, <code>center</code> (the default of a row), <code>end</code>, <code>baseline</code> or <code>stretch</code>.',
      '<code>align</code> выравнивает элементы поперёк ряда: <code>start</code>, <code>center</code> (по умолчанию в ряду), <code>end</code>, <code>baseline</code> или <code>stretch</code>.',
      '<code>align</code> 控制交叉轴对齐：<code>start</code>、<code>center</code>（横向排列的默认值）、<code>end</code>、<code>baseline</code> 或 <code>stretch</code>。')),
  demo('separator', l('Separator', 'Разделитель', '分隔符'),
    l('<code>separator</code> takes a text or a snippet. It is drawn by each <code>SpaceItem</code> before itself and follows <code>{#if}</code> and <code>{#each}</code>.',
      '<code>separator</code> принимает текст или сниппет. Его рисует каждый <code>SpaceItem</code> перед собой, и он следует за <code>{#if}</code> и <code>{#each}</code>.',
      '<code>separator</code> 接受文本或片段（snippet）。每个 <code>SpaceItem</code> 在自身之前绘制它，并随 <code>{#if}</code> 与 <code>{#each}</code> 变化。')),
  demo('wrap', l('Wrap', 'Перенос', '自动换行'),
    l('<code>wrap</code> lets a row go on in the next line; a pair in <code>size</code> sets the gaps between columns and between rows.',
      '<code>wrap</code> переносит ряд на следующую строку; пара в <code>size</code> задаёт промежутки между колонками и между строками.',
      '<code>wrap</code> 让横向排列换行；<code>size</code> 传入数组可分别设置列间距与行间距。')),
  demo('compact', l('Compact', 'Склеенный блок', '紧凑布局'),
    l('<code>SpaceCompact</code> joins controls into one block: their borders overlap and only the outer corners stay round. <code>block</code> makes it as wide as its parent. On a screen narrower than 400 px a <code>block</code> with a date or time field and three controls or more takes a column.',
      '<code>SpaceCompact</code> склеивает элементы в один блок: границы накладываются, скруглёнными остаются только внешние углы. <code>block</code> растягивает блок на ширину родителя. На экране уже 400 px блок <code>block</code> с полем даты или времени из трёх и более элементов встаёт в колонку.',
      '<code>SpaceCompact</code> 将多个控件合并为一个整体：边框重叠，仅保留外侧圆角。<code>block</code> 使其与父元素同宽。在窄于 400 px 的屏幕上，包含日期或时间输入框且不少于三个控件的 <code>block</code> 组合改为纵向排列。')),
  demo('compact-size', l('Compact sizes', 'Размеры блока', '紧凑布局尺寸'),
    l('<code>size</code> of the block is the size of every control that names none of its own.',
      '<code>size</code> блока задаёт размер каждому элементу, у которого нет своего.',
      '区块的 <code>size</code> 会应用到所有未单独指定尺寸的控件。')),
  demo('compact-vertical', l('Compact, vertical', 'Блок по вертикали', '垂直紧凑布局'),
    l('<code>vertical</code> stacks the controls of a block.', '<code>vertical</code> складывает элементы блока в колонку.', '<code>vertical</code> 让区块内的控件纵向堆叠。')),
  demo('addon', l('Addon', 'Приставка', '附加单元'),
    l('<code>SpaceAddon</code> is a cell of text in a block, as high as the controls beside it.',
      '<code>SpaceAddon</code> — ячейка с текстом в блоке, одной высоты с соседними элементами.',
      '<code>SpaceAddon</code> 是区块中的文本单元，高度与相邻控件一致。')),
  demo('nested', l('Nested and wrapped', 'Вложенные блоки и обёртки', '嵌套与包裹'),
    l('Blocks inside a block are joined as one. A control wrapped in a <code>Tooltip</code> or a <code>Dropdown</code> stays joined; what it opens is not part of the block.',
      'Блоки внутри блока склеиваются в один. Элемент в обёртке <code>Tooltip</code> или <code>Dropdown</code> остаётся склеенным; то, что он открывает, в блок не входит.',
      '嵌套的区块会合并为一个整体。被 <code>Tooltip</code> 或 <code>Dropdown</code> 包裹的控件仍保持紧凑连接；它打开的内容不受影响。')),
  demo('semantic', l('Classes and styles', 'Классы и стили', '自定义类名与样式'),
    l('<code>classNames</code> and <code>styles</code> address the parts <code>root</code>, <code>item</code> and <code>separator</code>.',
      '<code>classNames</code> и <code>styles</code> адресуют части <code>root</code>, <code>item</code> и <code>separator</code>.',
      '<code>classNames</code> 与 <code>styles</code> 作用于 <code>root</code>、<code>item</code> 和 <code>separator</code> 部分。'))
];

export const apiRows: ApiRow[] = [
  row('orientation', l('The direction of the row; horizontal unless it or <code>vertical</code> says otherwise. It wins over <code>vertical</code>.', 'Направление ряда; горизонтальный, пока этот пропс или <code>vertical</code> не скажут иное. Имеет приоритет над <code>vertical</code>.', '排列方向；默认横向，可由本属性或 <code>vertical</code> 改变。优先于 <code>vertical</code>。'), "'horizontal' | 'vertical'"),
  row('vertical', l('A shorthand for <code>orientation="vertical"</code>.', 'Краткая запись <code>orientation="vertical"</code>.', '<code>orientation="vertical"</code> 的简写。'), 'boolean', 'false'),
  row('size', l('The gap: a name or a number of pixels; a pair is the gap between columns and between rows.', 'Промежуток: имя или число пикселей; пара — промежуток между колонками и между строками.', '间距：名称或像素数值；数组分别为列间距与行间距。'), 'SpaceSize | [SpaceSize, SpaceSize]', "'small'"),
  row('align', l('Alignment across the row. Without it a row is centered; in a column an element keeps its width and a <code>SpaceItem</code> fills it.', 'Выравнивание поперёк ряда. Без него ряд выровнен по центру; в колонке элемент сохраняет ширину, а <code>SpaceItem</code> занимает всю.', '交叉轴对齐。未设置时横向排列居中；纵向排列时元素保持宽度，<code>SpaceItem</code> 占满。'), "'start' | 'end' | 'center' | 'baseline' | 'stretch'"),
  row('wrap', l('A horizontal row goes on in the next line.', 'Горизонтальный ряд переносится на следующую строку.', '横向排列时自动换行。'), 'boolean', 'false'),
  row('separator', l('Drawn between the items, by each <code>SpaceItem</code> before itself.', 'Рисуется между элементами: каждый <code>SpaceItem</code> ставит его перед собой.', '显示在各项之间，由每个 <code>SpaceItem</code> 在自身之前绘制。'), 'string | Snippet'),
  row('classNames', l('Extra classes for the parts <code>root</code>, <code>item</code> and <code>separator</code>.', 'Дополнительные классы частей <code>root</code>, <code>item</code> и <code>separator</code>.', '<code>root</code>、<code>item</code>、<code>separator</code> 部分的附加类名。'), 'SpaceClassNames'),
  row('styles', l('Inline styles for the same parts.', 'Инлайн-стили тех же частей.', '同名部分的内联样式。'), 'SpaceStyles'),
  row('children', l('The elements.', 'Элементы.', '子元素。'), 'Snippet'),
  row('class / style', l('Class and style of the root.', 'Класс и стиль корня.', '根元素的类名与样式。'), 'string'),
  row('native attributes', l('Other attributes of the root <code>&lt;div&gt;</code>.', 'Остальные атрибуты корневого <code>&lt;div&gt;</code>.', '根 <code>&lt;div&gt;</code> 的其他原生属性。'), 'HTMLAttributes<HTMLDivElement>')
];

export const itemRows: ApiRow[] = [
  row('children', l('One item.', 'Один элемент.', '单个条目内容。'), 'Snippet'),
  row('class / style', l('Class and style of the element of the item.', 'Класс и стиль элемента.', '条目元素的类名与样式。'), 'string'),
  row('native attributes', l('Other attributes of the <code>&lt;div&gt;</code>.', 'Остальные атрибуты <code>&lt;div&gt;</code>.', '<code>&lt;div&gt;</code> 的其他原生属性。'), 'HTMLAttributes<HTMLDivElement>')
];

export const compactRows: ApiRow[] = [
  row('block', l('As wide as the parent.', 'Во всю ширину родителя.', '与父元素同宽。'), 'boolean', 'false'),
  row('orientation', l('The direction of the block; horizontal unless it or <code>vertical</code> says otherwise. It wins over <code>vertical</code>.', 'Направление блока; горизонтальный, пока этот пропс или <code>vertical</code> не скажут иное. Имеет приоритет над <code>vertical</code>.', '区块方向；默认横向，可由本属性或 <code>vertical</code> 改变。优先于 <code>vertical</code>。'), "'horizontal' | 'vertical'"),
  row('vertical', l('A shorthand for <code>orientation="vertical"</code>.', 'Краткая запись <code>orientation="vertical"</code>.', '<code>orientation="vertical"</code> 的简写。'), 'boolean', 'false'),
  row('size', l('The size of the controls that name none of their own. <code>middle</code> and <code>default</code> are aliases of <code>medium</code>.', 'Размер элементов, у которых нет своего. <code>middle</code> и <code>default</code> — алиасы <code>medium</code>.', '未单独指定尺寸的控件所用尺寸。<code>middle</code> 与 <code>default</code> 是 <code>medium</code> 的别名。'), "'large' | 'medium' | 'middle' | 'small' | 'default'"),
  row('children', l('The controls: <code>Button</code>, <code>Input</code>, <code>InputPassword</code>, <code>InputSearch</code>, <code>InputTextArea</code>, <code>Select</code>, <code>DatePicker</code>, <code>DateRangePicker</code>, <code>TimePicker</code>, <code>TimeRangePicker</code>, <code>SpaceAddon</code> and nested blocks.', 'Элементы: <code>Button</code>, <code>Input</code>, <code>InputPassword</code>, <code>InputSearch</code>, <code>InputTextArea</code>, <code>Select</code>, <code>DatePicker</code>, <code>DateRangePicker</code>, <code>TimePicker</code>, <code>TimeRangePicker</code>, <code>SpaceAddon</code> и вложенные блоки.', '控件：<code>Button</code>、<code>Input</code>、<code>InputPassword</code>、<code>InputSearch</code>、<code>InputTextArea</code>、<code>Select</code>、<code>DatePicker</code>、<code>DateRangePicker</code>、<code>TimePicker</code>、<code>TimeRangePicker</code>、<code>SpaceAddon</code> 以及嵌套区块。'), 'Snippet'),
  row('class / style', l('Class and style of the root.', 'Класс и стиль корня.', '根元素的类名与样式。'), 'string'),
  row('native attributes', l('Other attributes of the root <code>&lt;div&gt;</code>.', 'Остальные атрибуты корневого <code>&lt;div&gt;</code>.', '根 <code>&lt;div&gt;</code> 的其他原生属性。'), 'HTMLAttributes<HTMLDivElement>')
];

export const addonRows: ApiRow[] = [
  row('children', l('The content of the cell.', 'Содержимое ячейки.', '单元内容。'), 'Snippet'),
  row('class / style', l('Class and style of the cell.', 'Класс и стиль ячейки.', '单元的类名与样式。'), 'string'),
  row('native attributes', l('Other attributes of the <code>&lt;div&gt;</code>.', 'Остальные атрибуты <code>&lt;div&gt;</code>.', '<code>&lt;div&gt;</code> 的其他原生属性。'), 'HTMLAttributes<HTMLDivElement>')
];

const t = (name: string, value: string, en: string, ru: string, zh: string): TokenRow => ({ name, value, description: l(en, ru, zh) });

export const tokenRows: TokenRow[] = [
  t('--ads-space-gap-sm', '8px', 'The gap of <code>size="small"</code>.', 'Промежуток <code>size="small"</code>.', '<code>size="small"</code> 的间距。'),
  t('--ads-space-gap-md', '16px', 'The gap of <code>size="medium"</code>.', 'Промежуток <code>size="medium"</code>.', '<code>size="medium"</code> 的间距。'),
  t('--ads-space-gap-lg', '24px', 'The gap of <code>size="large"</code>.', 'Промежуток <code>size="large"</code>.', '<code>size="large"</code> 的间距。'),
  t('--ads-space-compact-divider', 'rgba(255, 255, 255, 0.4)', 'The line between two solid buttons of a block.', 'Линия между двумя залитыми кнопками блока.', '区块内两个实心按钮之间的分隔线。')
];
