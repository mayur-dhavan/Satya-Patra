export type XrayFilterCategory = 'all' | 'red_flag' | 'key_fact' | 'identifier';

export interface LoupeCropRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  focusX: number;
  focusY: number;
}

export interface LoupeOverlayPosition {
  left: number;
  top: number;
}

export function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  if (max < min) return min;
  return Math.max(min, Math.min(max, val));
}

export function computeBoxCenterNorm(box2d: readonly number[] | null | undefined): {
  normX: number;
  normY: number;
} {
  if (!Array.isArray(box2d) || box2d.length < 4) {
    return { normX: 500, normY: 500 };
  }
  const ymin = clamp(Number(box2d[0]), 0, 1000);
  const xmin = clamp(Number(box2d[1]), 0, 1000);
  const ymax = clamp(Number(box2d[2]), 0, 1000);
  const xmax = clamp(Number(box2d[3]), 0, 1000);
  return {
    normX: Math.round((xmin + xmax) / 2),
    normY: Math.round((ymin + ymax) / 2),
  };
}

export function computeLoupeSourceCrop(
  imageW: number,
  imageH: number,
  normX: number,
  normY: number,
  lensDiameterPx: number,
  zoom = 2.2,
): LoupeCropRect {
  const safeW = Math.max(1, imageW);
  const safeH = Math.max(1, imageH);
  const safeZoom = Math.max(1.2, zoom);
  const safeDiameter = Math.max(40, lensDiameterPx);

  const focusX = (clamp(normX, 0, 1000) / 1000) * safeW;
  const focusY = (clamp(normY, 0, 1000) / 1000) * safeH;

  const sw = Math.min(safeW, safeDiameter / safeZoom);
  const sh = Math.min(safeH, safeDiameter / safeZoom);

  const sx = clamp(focusX - sw / 2, 0, Math.max(0, safeW - sw));
  const sy = clamp(focusY - sh / 2, 0, Math.max(0, safeH - sh));

  return {
    sx: Math.round(sx),
    sy: Math.round(sy),
    sw: Math.max(1, Math.round(sw)),
    sh: Math.max(1, Math.round(sh)),
    focusX: Math.round(focusX),
    focusY: Math.round(focusY),
  };
}

export function computeLoupePosition(
  stageW: number,
  stageH: number,
  normX: number,
  normY: number,
  loupeSizePx: number,
  liftOffsetPx = 28,
): LoupeOverlayPosition {
  const safeW = Math.max(loupeSizePx, stageW);
  const safeH = Math.max(loupeSizePx, stageH);
  const pad = 8;

  const anchorX = (clamp(normX, 0, 1000) / 1000) * safeW;
  const anchorY = (clamp(normY, 0, 1000) / 1000) * safeH;

  // Prefer placing the lens above the tap/cursor point so a finger doesn't cover it;
  // flip below if too close to the top edge of the stage.
  const canPlaceAbove = anchorY - loupeSizePx - liftOffsetPx >= pad;
  const rawTop = canPlaceAbove
    ? anchorY - loupeSizePx - liftOffsetPx
    : anchorY + liftOffsetPx;

  const left = clamp(anchorX - loupeSizePx / 2, pad, Math.max(pad, safeW - loupeSizePx - pad));
  const top = clamp(rawTop, pad, Math.max(pad, safeH - loupeSizePx - pad));

  return {
    left: Math.round(left),
    top: Math.round(top),
  };
}

export function filterBoxesByCategory<T extends { kind: string }>(
  boxes: readonly T[],
  category: XrayFilterCategory,
): T[] {
  if (!Array.isArray(boxes)) return [];
  if (category === 'all') return boxes.slice();
  return boxes.filter((b) => b && b.kind === category);
}
