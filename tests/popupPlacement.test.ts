import { describe, expect, it } from 'vitest';
import {
  EDGE_GAP,
  computePlacement,
  formatPlacement,
  mirrorPlacement,
  parsePlacement,
  type PlacementInput
} from '../src/lib/internal/popup/placement';
import { POPUP_PLACEMENTS } from '../src/lib/internal/popup/types';

const base: PlacementInput = {
  anchor: { left: 400, top: 300, width: 100, height: 40 },
  panel: { width: 200, height: 100 },
  viewport: { width: 1000, height: 800 },
  placement: 'top',
  offset: 4,
  autoAdjustOverflow: true,
  rtl: false
};
const at = (overrides: Partial<PlacementInput>) => computePlacement({ ...base, ...overrides });

describe('placement: the 12 placements (R1)', () => {
  // Anchor 400,300 100x40; panel 200x100; gap 4. Centered panel: x 350 (above, below) or y 270 (left, right).
  const cases: Array<[PlacementInput['placement'], number, number]> = [
    ['top', 350, 196],
    ['topLeft', 400, 196],
    ['topRight', 300, 196],
    ['bottom', 350, 344],
    ['bottomLeft', 400, 344],
    ['bottomRight', 300, 344],
    ['left', 196, 270],
    ['leftTop', 196, 300],
    ['leftBottom', 196, 240],
    ['right', 504, 270],
    ['rightTop', 504, 300],
    ['rightBottom', 504, 240]
  ];

  it.each(cases)('%s puts the panel at %i, %i', (placement, x, y) => {
    const result = at({ placement });
    expect([result.x, result.y]).toEqual([x, y]);
    expect(result.placement).toBe(placement);
  });

  it('covers every one of the 12 placement names', () => {
    expect(cases.map(([name]) => name).sort()).toEqual([...POPUP_PLACEMENTS].sort());
  });

  it('reports the side of the anchor the panel is on', () => {
    expect(at({ placement: 'topRight' }).side).toBe('top');
    expect(at({ placement: 'leftBottom' }).side).toBe('left');
    expect(at({ placement: 'right' }).side).toBe('right');
    expect(at({ placement: 'bottomLeft' }).side).toBe('bottom');
  });

  it('offset is the gap between the anchor and the panel', () => {
    expect(at({ placement: 'bottom', offset: 12 }).y).toBe(352);
    expect(at({ placement: 'right', offset: 0 }).x).toBe(500);
  });

  it('a point anchor is an anchor of no size', () => {
    const result = at({ anchor: { left: 120, top: 80, width: 0, height: 0 }, placement: 'bottomLeft' });
    expect([result.x, result.y]).toEqual([120, 84]);
  });
});

describe('placement: names', () => {
  it('formatPlacement is the inverse of parsePlacement for all 12', () => {
    for (const placement of POPUP_PLACEMENTS) {
      const { side, align } = parsePlacement(placement);
      expect(formatPlacement(side, align)).toBe(placement);
    }
  });

  it('mirrorPlacement swaps left and right, and is its own inverse (R15)', () => {
    expect(mirrorPlacement('bottomLeft')).toBe('bottomRight');
    expect(mirrorPlacement('topRight')).toBe('topLeft');
    expect(mirrorPlacement('left')).toBe('right');
    expect(mirrorPlacement('leftTop')).toBe('rightTop');
    expect(mirrorPlacement('rightBottom')).toBe('leftBottom');
    expect(mirrorPlacement('top')).toBe('top');
    for (const placement of POPUP_PLACEMENTS) expect(mirrorPlacement(mirrorPlacement(placement))).toBe(placement);
  });

  it('rtl mirrors the placement before placing', () => {
    const result = at({ placement: 'bottomLeft', rtl: true });
    expect(result.placement).toBe('bottomRight');
    expect(result.x).toBe(300);
    expect(at({ placement: 'left', rtl: true }).placement).toBe('right');
  });
});

describe('placement: overflow (R2)', () => {
  it('flips to the opposite side when there is no room and the other side fits', () => {
    const top = at({ placement: 'top', anchor: { left: 400, top: 10, width: 100, height: 40 } });
    expect(top.placement).toBe('bottom');
    expect(top.y).toBe(54);
    expect(at({ placement: 'topLeft', anchor: { left: 400, top: 10, width: 100, height: 40 } }).placement).toBe('bottomLeft');
    expect(at({ placement: 'left', anchor: { left: 50, top: 300, width: 100, height: 40 } }).placement).toBe('right');
    expect(at({ placement: 'rightBottom', anchor: { left: 900, top: 300, width: 80, height: 40 } }).placement).toBe('leftBottom');
    const bottom = at({ placement: 'bottom', anchor: { left: 400, top: 740, width: 100, height: 40 } });
    expect(bottom.placement).toBe('top');
    expect(bottom.y).toBe(636);
  });

  it('keeps the side when the other side sticks out more', () => {
    const result = at({
      placement: 'top',
      viewport: { width: 1000, height: 150 },
      anchor: { left: 400, top: 60, width: 100, height: 40 }
    });
    // Above: 44px out. Below: 54px out.
    expect(result.placement).toBe('top');
  });

  it('does not flip when it fits', () => {
    expect(at({ placement: 'top' }).placement).toBe('top');
  });

  it('autoAdjustOverflow false neither flips nor shifts', () => {
    const anchor = { left: 5, top: 10, width: 20, height: 40 };
    const result = at({ placement: 'top', anchor, autoAdjustOverflow: false });
    expect(result.placement).toBe('top');
    expect([result.x, result.y]).toEqual([-85, -94]);
  });

  it('shifts an unaligned placement along the edge, 8 px from it (EDGE_GAP)', () => {
    const left = at({ placement: 'top', anchor: { left: 5, top: 300, width: 20, height: 40 } });
    expect(left.x).toBe(EDGE_GAP);
    const right = at({ placement: 'top', anchor: { left: 950, top: 300, width: 40, height: 40 } });
    expect(right.x).toBe(1000 - 200 - EDGE_GAP);
    const side = at({ placement: 'left', anchor: { left: 400, top: 790, width: 40, height: 20 } });
    expect(side.y).toBe(800 - 100 - EDGE_GAP);
  });

  it('R3: the shift never goes past the anchor, so a panel leaves the screen with an anchor that was scrolled away', () => {
    expect(at({ placement: 'right', anchor: { left: 400, top: -500, width: 40, height: 40 } }).y).toBe(-460 + EDGE_GAP);
    expect(at({ placement: 'right', anchor: { left: 400, top: 1500, width: 40, height: 40 } }).y).toBe(1500 - 100 - EDGE_GAP);
    expect(at({ placement: 'top', anchor: { left: -600, top: 300, width: 40, height: 40 } }).x).toBe(-560 + EDGE_GAP);
    // With a part of the anchor still on the screen the panel stays inside it, as before.
    expect(at({ placement: 'right', anchor: { left: 400, top: -30, width: 40, height: 40 } }).y).toBe(EDGE_GAP);
  });

  it('a panel too wide for both gaps keeps what is left on each side; one wider than the viewport starts at 0', () => {
    expect(at({ placement: 'top', panel: { width: 990, height: 100 }, anchor: { left: 5, top: 300, width: 20, height: 40 } }).x).toBe(5);
    expect(at({ placement: 'top', panel: { width: 1000, height: 100 }, anchor: { left: 950, top: 300, width: 20, height: 40 } }).x).toBe(0);
  });

  it('an aligned placement only flips: it is not shifted', () => {
    const result = at({ placement: 'topLeft', anchor: { left: 950, top: 300, width: 40, height: 40 } });
    expect(result.x).toBe(950);
  });

  it('a panel wider than the viewport starts at the edge', () => {
    const result = at({ placement: 'top', panel: { width: 1200, height: 50 } });
    expect(result.x).toBe(0);
  });
});

describe('placement: arrow (R6)', () => {
  const arrow = { size: 8, pointAtCenter: false, edge: 16 };

  it('no arrow: no offset', () => {
    expect(at({ placement: 'top' }).arrow).toBeNull();
    expect(at({ placement: 'top', arrow: null }).arrow).toBeNull();
  });

  it('an unaligned placement points at the middle of the anchor', () => {
    expect(at({ placement: 'top', arrow }).arrow).toBe(100);
    expect(at({ placement: 'left', arrow }).arrow).toBe(50);
  });

  it('after a shift it still points at the anchor', () => {
    const result = at({ placement: 'top', arrow, anchor: { left: 25, top: 300, width: 40, height: 40 } });
    expect(result.x).toBe(EDGE_GAP);
    expect(result.arrow).toBe(45 - EDGE_GAP);
  });

  it('an aligned placement keeps the arrow at the edge distance', () => {
    expect(at({ placement: 'topLeft', arrow }).arrow).toBe(16);
    expect(at({ placement: 'topRight', arrow }).arrow).toBe(184);
    expect(at({ placement: 'leftTop', arrow }).arrow).toBe(16);
    expect(at({ placement: 'rightBottom', arrow }).arrow).toBe(84);
  });

  it('a panel beside the anchor uses sideEdge, one above or below it uses edge', () => {
    const sided = { ...arrow, edge: 14, sideEdge: 10 };
    expect(at({ placement: 'leftTop', arrow: sided }).arrow).toBe(10);
    expect(at({ placement: 'rightBottom', arrow: sided }).arrow).toBe(90);
    expect(at({ placement: 'topLeft', arrow: sided }).arrow).toBe(14);
    expect(at({ placement: 'bottomRight', arrow: sided }).arrow).toBe(186);
  });

  it('without sideEdge a panel beside the anchor uses edge as well', () => {
    expect(at({ placement: 'leftBottom', arrow }).arrow).toBe(84);
  });

  it('pointAtCenter points at the middle of the anchor for an aligned placement', () => {
    expect(at({ placement: 'topLeft', arrow: { ...arrow, pointAtCenter: true } }).arrow).toBe(50);
  });

  it('an arrow that would point past a narrow anchor points at its middle', () => {
    const result = at({ placement: 'topLeft', arrow, anchor: { left: 400, top: 300, width: 10, height: 40 } });
    expect(result.arrow).toBe(8);
  });

  it('stays clear of the corners of the panel', () => {
    const result = at({ placement: 'topLeft', arrow: { ...arrow, edge: 2 } });
    expect(result.arrow).toBe(8);
    expect(at({ placement: 'top', arrow, panel: { width: 10, height: 20 } }).arrow).toBe(5);
  });

  it('follows the flipped side: the arrow offset is along the panel', () => {
    const result = at({ placement: 'top', arrow, anchor: { left: 400, top: 10, width: 100, height: 40 } });
    expect(result.placement).toBe('bottom');
    expect(result.arrow).toBe(100);
  });
});

describe('placement: the room for the panel', () => {
  // Anchor 400,300 100x40, viewport 800 high, gap 4.
  it('above the anchor: from the top of the viewport to the anchor and the gap', () => {
    expect(at({ placement: 'top' }).room).toBe(296);
  });

  it('below the anchor: from the anchor and the gap to the bottom of the viewport', () => {
    expect(at({ placement: 'bottomLeft' }).room).toBe(456);
  });

  it('beside the anchor: the whole viewport', () => {
    expect(at({ placement: 'rightTop' }).room).toBe(800);
    expect(at({ placement: 'left' }).room).toBe(800);
  });

  it('is the room of the side the panel flipped to', () => {
    expect(at({ placement: 'bottom', anchor: { left: 400, top: 740, width: 100, height: 40 } }).room).toBe(736);
  });

  it('is never negative', () => {
    expect(at({ placement: 'bottom', autoAdjustOverflow: false, anchor: { left: 400, top: 900, width: 100, height: 40 } }).room).toBe(0);
  });
});

describe('placement: the other alignment (`adjustAlign`)', () => {
  // Anchor 100 wide, panel 200 wide, viewport 1000 wide.
  const right = { left: 880, top: 300, width: 100, height: 40 };
  const leftEdge = { left: 20, top: 300, width: 100, height: 40 };

  it('a panel that sticks out to the right aligns with the right edge of the anchor', () => {
    const result = at({ placement: 'bottomLeft', anchor: right, adjustAlign: true });
    expect(result.placement).toBe('bottomRight');
    expect(result.x).toBe(780);
  });

  it('and one that sticks out to the left with the left edge', () => {
    const result = at({ placement: 'topRight', anchor: leftEdge, adjustAlign: true });
    expect(result.placement).toBe('topLeft');
    expect(result.x).toBe(20);
  });

  it('keeps the asked alignment when it fits', () => {
    expect(at({ placement: 'bottomLeft', adjustAlign: true }).placement).toBe('bottomLeft');
  });

  it('moves into the viewport when both alignments stick out', () => {
    const result = at({ placement: 'bottomLeft', anchor: leftEdge, panel: { width: 990, height: 50 }, adjustAlign: true });
    expect(result.x).toBeGreaterThanOrEqual(0);
    expect(result.x + 990).toBeLessThanOrEqual(1000);
  });

  it('a panel wider than the viewport starts at its edge', () => {
    expect(at({ placement: 'bottomLeft', anchor: leftEdge, panel: { width: 1200, height: 50 }, adjustAlign: true }).x).toBe(0);
  });

  it('works beside the anchor along the height', () => {
    const low = { left: 400, top: 760, width: 100, height: 40 };
    const result = at({ placement: 'rightTop', anchor: low, adjustAlign: true });
    expect(result.placement).toBe('rightBottom');
    expect(result.y).toBe(800 - 100 - EDGE_GAP);
  });

  it('the arrow follows the alignment that was taken', () => {
    const result = at({ placement: 'bottomLeft', anchor: right, adjustAlign: true, arrow: { size: 8, pointAtCenter: false, edge: 14 } });
    expect(result.arrow).toBe(200 - 14);
  });

  it('changes nothing without `autoAdjustOverflow`, or without the option', () => {
    expect(at({ placement: 'bottomLeft', anchor: right, adjustAlign: true, autoAdjustOverflow: false }).placement).toBe('bottomLeft');
    expect(at({ placement: 'bottomLeft', anchor: right }).placement).toBe('bottomLeft');
  });
});


describe('placement: kept inside the width of the viewport (`keepInWidth`)', () => {
  // Viewport 320 wide: a menu of 250 px at its left, a popup of 160 px beside it fits neither right nor left.
  const phone = { viewport: { width: 320, height: 800 }, anchor: { left: 20, top: 100, width: 250, height: 40 }, panel: { width: 160, height: 100 } };

  it('a panel that fits on neither side of its anchor is moved over it', () => {
    const result = at({ ...phone, placement: 'rightTop', keepInWidth: true });
    expect(result.x).toBe(320 - 160 - EDGE_GAP);
    expect(result.y).toBe(100);
  });

  it('without the option it stays beside the anchor, past the edge', () => {
    expect(at({ ...phone, placement: 'rightTop' }).x).toBe(274);
  });

  it('a panel below its anchor that sticks out along the edge is moved in', () => {
    const result = at({ ...phone, anchor: { left: 280, top: 100, width: 40, height: 40 }, placement: 'bottomLeft', keepInWidth: true });
    expect(result.x).toBe(320 - 160 - EDGE_GAP);
  });

  it('counts what is added to x afterwards, so a shifted panel stays inside too', () => {
    expect(at({ ...phone, placement: 'rightTop', keepInWidth: true, shiftX: 24 }).x + 24).toBe(320 - 160 - EDGE_GAP);
    expect(at({ ...phone, placement: 'rightTop', keepInWidth: true, shiftX: -400 }).x - 400).toBe(EDGE_GAP);
  });

  it('a panel that fits is where it would be', () => {
    expect(at({ placement: 'rightTop', keepInWidth: true }).x).toBe(at({ placement: 'rightTop' }).x);
  });

  it('a panel wider than the viewport starts at its edge', () => {
    expect(at({ ...phone, panel: { width: 400, height: 100 }, placement: 'rightTop', keepInWidth: true }).x).toBe(0);
  });
});

describe('placement: another side when neither has room (`turnSide`)', () => {
  // A window of 500 px: 200 px on the left of the anchor and 200 px on its right, for a panel of 250 px.
  const tight: Partial<PlacementInput> = {
    viewport: { width: 500, height: 800 },
    anchor: { left: 210, top: 300, width: 80, height: 40 },
    panel: { width: 250, height: 100 },
    turnSide: true
  };

  it.each(['left', 'leftTop', 'leftBottom', 'right', 'rightTop', 'rightBottom'] as const)('%s goes above its anchor, centered', (placement) => {
    const result = at({ ...tight, placement });
    expect([result.placement, result.side]).toEqual(['top', 'top']);
    expect([result.x, result.y]).toEqual([125, 196]);
  });

  it('goes below when there is no room above', () => {
    const result = at({ ...tight, anchor: { left: 210, top: 50, width: 80, height: 40 }, placement: 'right' });
    expect(result.placement).toBe('bottom');
    expect(result.y).toBe(94);
  });

  it('the opposite side comes first, when it has room', () => {
    expect(at({ ...tight, anchor: { left: 300, top: 300, width: 80, height: 40 }, placement: 'right' }).placement).toBe('left');
  });

  it('a panel that fits stands exactly where it stands without the option', () => {
    for (const placement of POPUP_PLACEMENTS) {
      expect(at({ placement, offset: 10, turnSide: true })).toEqual(at({ placement, offset: 10 }));
      expect(at({ placement, offset: 30, keepInWidth: true })).toEqual(at({ placement, offset: 30 }));
    }
  });

  it('a side with room is kept', () => {
    expect(at({ ...tight, viewport: { width: 1000, height: 800 }, placement: 'right' }).placement).toBe('right');
  });

  it('above, it is moved along the edge into the window, and the arrow still points at the anchor', () => {
    const result = at({ ...tight, viewport: { width: 320, height: 800 }, anchor: { left: 230, top: 300, width: 60, height: 40 }, placement: 'right', arrow: { size: 8, pointAtCenter: false, edge: 14 } });
    expect(result.placement).toBe('top');
    expect(result.x).toBe(320 - 250 - EDGE_GAP);
    expect(result.x + (result.arrow as number)).toBe(260);
  });

  it('no side has room: it stays inside the width of the window, over its anchor', () => {
    const result = at({ ...tight, viewport: { width: 500, height: 150 }, anchor: { left: 210, top: 60, width: 80, height: 40 }, placement: 'right' });
    expect(result.side).toBe('right');
    expect(result.x).toBe(500 - 250 - EDGE_GAP);
  });

  it('an anchor scrolled out sideways takes the panel with it', () => {
    const result = at({ ...tight, viewport: { width: 500, height: 150 }, anchor: { left: -300, top: 60, width: 80, height: 40 }, placement: 'right' });
    expect(result.x).toBe(-216);
  });

  it.each([
    ['bottomRight', { left: 20, top: 300, width: 60, height: 40 }, EDGE_GAP],
    ['topLeft', { left: 420, top: 300, width: 60, height: 40 }, 500 - 250 - EDGE_GAP]
  ] as const)('%s with no room along the edge is moved into the window on its own side', (placement, anchor, x) => {
    const result = at({ ...tight, anchor, placement });
    expect(result.placement).toBe(placement);
    expect(result.x).toBe(x);
  });

  it('right-to-left turns the same way', () => {
    expect(at({ ...tight, placement: 'right', rtl: true }).placement).toBe('top');
  });

  it('does nothing without the option, and nothing with `autoAdjustOverflow` off', () => {
    expect(at({ ...tight, turnSide: false, placement: 'right' }).placement).toBe('right');
    const off = at({ ...tight, autoAdjustOverflow: false, placement: 'right' });
    expect([off.placement, off.x]).toEqual(['right', 294]);
  });
});
