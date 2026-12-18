/**
 * The panel of Tabs that stands outside of them (specs/card.md, Q3): Card draws the bar in its header and the content of
 * the selected tab in its body. The bar says which tab names the panel, the owner says the id of the panel. Not public: no
 * prop of Tabs changes.
 *
 * The values are read through functions, so every change reaches the other side. Tabs takes the setting for itself and
 * hides it from what it renders, so Tabs inside a label or a list are plain ones.
 */
import { getContext, hasContext, setContext } from 'svelte';

export interface OuterTabPanel {
  /** The id of the panel, while there is one. */
  panelId: () => string | undefined;
  /** Called once by Tabs: reads the id of the selected tab. */
  connect: (selectedTabId: () => string | undefined) => void;
}

const KEY = Symbol('ads-outer-tab-panel');

/** Called by the component that renders nothing but the Tabs, during its initialization. */
export function provideTabPanel(panel: OuterTabPanel): void {
  setContext(KEY, panel);
}

/** Called by Tabs during its initialization: the setting meant for it, or `undefined`. */
export function takeTabPanel(): OuterTabPanel | undefined {
  if (!hasContext(KEY)) return undefined;
  const panel = getContext<OuterTabPanel | undefined>(KEY);
  setContext(KEY, undefined);
  return panel;
}
