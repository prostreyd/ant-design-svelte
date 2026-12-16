// The three tokens that give a field its height, shared by the token tables of Input, Select, DatePicker and TimePicker.
import type { TokenRow } from './data/button.ts';

const row = (name: string, value: string, size: string, description: string, ru: string, zh: string): TokenRow => ({
  name,
  value,
  description: {
    en: `Height of a ${size} field, the same as of a ${size} button. ${description}`.trim(),
    ru: `Высота поля ${size}, та же, что у кнопки ${size}. ${ru}`.trim(),
    zh: `${size} 输入框的高度，与 ${size} 按钮相同。${zh}`.trim()
  }
});

export const fieldHeightRows: TokenRow[] = [
  row('--ads-control-height', '32px', 'medium', 'The text stays in the middle.', 'Текст остаётся посередине.', '文本保持垂直居中。'),
  row('--ads-control-height-lg', '40px', 'large', '', '', ''),
  row('--ads-control-height-sm', '24px', 'small', '', '', '')
];
