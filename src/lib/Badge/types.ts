import type { SemanticStyle } from '../internal/semantic.js';

/** What a status dot says. */
export type BadgeStatus = 'success' | 'processing' | 'default' | 'error' | 'warning';

/** The height of the number: 20 px or 14 px. */
export type BadgeSize = 'medium' | 'small';

/** How far the mark is moved from its corner: towards the end of the line, and down. A number is pixels. */
export type BadgeOffset = readonly [number | string, number | string];

/** The named parts of a Badge that `classNames` and `styles` address. */
export type BadgeSemanticName = 'root' | 'indicator';

export type BadgeClassNames = Partial<Record<BadgeSemanticName, string>>;

export type BadgeStyles = Partial<Record<BadgeSemanticName, SemanticStyle>>;

/** The side of the ribbon; it follows the direction of the text. */
export type BadgeRibbonPlacement = 'start' | 'end';

/** The named parts of a BadgeRibbon that `classNames` and `styles` address. */
export type BadgeRibbonSemanticName = 'root' | 'indicator' | 'content';

export type BadgeRibbonClassNames = Partial<Record<BadgeRibbonSemanticName, string>>;

export type BadgeRibbonStyles = Partial<Record<BadgeRibbonSemanticName, SemanticStyle>>;
