// One font for every test stand. The library draws its text in the system fonts, which differ between a laptop and the
// CI image, and a plain `sans-serif` is whatever the machine says, so a width measured on one machine was not the width
// measured on another. The stands use Roboto from the repository instead; only the stands, the library keeps its stack.
//
// Roboto has no weight 600 (the library asks for it in a few places): the browser takes the nearest one, 700, the same on
// every machine. Only the Latin subset is loaded; text in other scripts falls back to a system font as before.
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-700.css';

const style = document.createElement('style');
// `:root:root` is more specific than the `:root` of tokens.css, so the order of the style sheets does not matter.
style.textContent = ":root:root { --ads-font-family: 'Roboto', sans-serif; } body { font-family: var(--ads-font-family); }";
document.head.append(style);

/**
 * Resolves when the three weights are loaded: the stand is mounted after that, so no text is measured in a fallback font.
 * A font that fails to load does not stop the stand: it opens in a system font, and e2e/stand-font.spec.ts says so.
 */
export const fontsReady: Promise<unknown> = Promise.all(['400', '500', '700'].map((weight) => document.fonts.load(`${weight} 14px Roboto`))).catch(
  (error: unknown) => console.error('The font of the test stands did not load', error)
);
