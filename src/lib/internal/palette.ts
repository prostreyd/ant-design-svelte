/*
 * The ten-step palette of a color (rule 5.5, criterion 3): the one file that imports `@ant-design/colors`, the same
 * palette function React, Vue and Angular use. Icon takes the lightest shade for the second color of a two-tone drawing
 * (specs/icon.md, Q4); the theme of ConfigProvider takes the shades of a seed color (specs/config-provider.md, Q3).
 */
import { generate } from '@ant-design/colors';

/** The background the dark palette is mixed against: the page of the dark theme of Ant Design. */
const DARK_BACKGROUND = '#141414';

/** The ten shades of `color`, lightest first; with `dark`, the shades for a dark page. Lower-case hex. */
export function palette(color: string, dark = false): string[] {
  return (dark ? generate(color, { theme: 'dark', backgroundColor: DARK_BACKGROUND }) : generate(color)).map((shade) =>
    shade.toLowerCase()
  );
}
