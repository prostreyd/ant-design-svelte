// The arithmetic of the virtual list (specs/vlist.md): which rows are drawn and where they stand.
import { describe, expect, it } from 'vitest';
import { alignedScroll, drawnRows, rowAt, rowOffsets, rowRange } from '../src/lib/internal/vlist/geometry';

/** Ten rows of 20 px, so row n stands at 20 n. */
const ten = rowOffsets(10, () => 20);

describe('rowOffsets', () => {
  it('VL3: the top of every row of its own height, and the height of them all', () => {
    expect(rowOffsets(3, (index) => [10, 30, 5][index])).toEqual([0, 10, 40, 45]);
    expect(rowOffsets(0, () => 20)).toEqual([0]);
  });
});

describe('rowAt', () => {
  it('the row that stands at a position, also on its first and last pixel', () => {
    expect(rowAt(ten, 0)).toBe(0);
    expect(rowAt(ten, 19)).toBe(0);
    expect(rowAt(ten, 20)).toBe(1);
    expect(rowAt(ten, 199)).toBe(9);
  });

  it('a position outside the list gives the first or the last row', () => {
    expect(rowAt(ten, -50)).toBe(0);
    expect(rowAt(ten, 5000)).toBe(9);
    expect(rowAt([0], 10)).toBe(0);
  });
});

describe('rowRange', () => {
  it('VL1: the rows of the view and the margin around it', () => {
    expect(rowRange(ten, 0, 40, 0)).toEqual([0, 3]);
    expect(rowRange(ten, 100, 40, 20)).toEqual([4, 9]);
  });

  it('a position past the end shows the last view', () => {
    expect(rowRange(ten, 1000, 40, 0)).toEqual([8, 10]);
  });

  it('a view higher than the list draws it all', () => {
    expect(rowRange(ten, 0, 500, 0)).toEqual([0, 10]);
  });

  it('no rows: nothing', () => {
    expect(rowRange([0], 0, 40, 20)).toEqual([0, 0]);
  });
});

describe('drawnRows', () => {
  it('each row carries the room of the rows left out before it', () => {
    expect(drawnRows(ten, [3, 5], [])).toEqual({
      rows: [
        { index: 3, before: 60 },
        { index: 4, before: 0 }
      ],
      after: 100
    });
  });

  it('VL6, VL7: kept rows outside the range stand in their place in the order', () => {
    expect(drawnRows(ten, [4, 5], [8, 1])).toEqual({
      rows: [
        { index: 1, before: 20 },
        { index: 4, before: 40 },
        { index: 8, before: 60 }
      ],
      after: 20
    });
  });

  it('a kept row inside the range, twice or outside the data is not drawn again', () => {
    expect(drawnRows(ten, [0, 2], [1, 7, 7, -1, 12]).rows.map((row) => row.index)).toEqual([0, 1, 7]);
  });

  it('no rows: no room', () => {
    expect(drawnRows([0], [0, 0], [])).toEqual({ rows: [], after: 0 });
  });
});

describe('alignedScroll', () => {
  // A view of 100 px at the position 200: it shows 200 to 300.
  it('puts a row in the middle of the view, not above the start of the list', () => {
    expect(alignedScroll(500, 20, 200, 100, 'center')).toBe(460);
    expect(alignedScroll(10, 20, 200, 100, 'center')).toBe(0);
  });

  it('VL8: at the top and at the bottom of the view, with the offset between', () => {
    expect(alignedScroll(500, 20, 200, 100, 'top')).toBe(500);
    expect(alignedScroll(500, 20, 200, 100, 'bottom')).toBe(420);
    expect(alignedScroll(500, 20, 200, 100, 'top', 8)).toBe(492);
    expect(alignedScroll(500, 20, 200, 100, 'bottom', 8)).toBe(428);
  });

  it('VL8: "auto" does not move for a row in view', () => {
    expect(alignedScroll(220, 20, 200, 100, 'auto')).toBeNull();
    expect(alignedScroll(280, 20, 200, 100, 'auto')).toBeNull();
  });

  it('VL8: "auto" moves as little as shows the row, up or down', () => {
    expect(alignedScroll(150, 20, 200, 100, 'auto')).toBe(150);
    expect(alignedScroll(290, 20, 200, 100, 'auto')).toBe(210);
  });

  it('a row higher than the view shows its beginning', () => {
    expect(alignedScroll(250, 300, 200, 100, 'auto')).toBe(250);
  });

  it('never above the top of the list', () => {
    expect(alignedScroll(0, 20, 200, 100, 'bottom')).toBe(0);
    expect(alignedScroll(4, 20, 200, 100, 'top', 10)).toBe(0);
  });
});
