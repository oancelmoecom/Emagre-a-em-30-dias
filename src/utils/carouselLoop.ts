export function normalizeLoopScrollLeft(scrollLeft: number, halfWidth: number): number {
  if (halfWidth <= 0 || !Number.isFinite(scrollLeft) || !Number.isFinite(halfWidth)) {
    return 0;
  }

  let normalized = scrollLeft;
  while (normalized >= halfWidth) {
    normalized -= halfWidth;
  }
  while (normalized < 0) {
    normalized += halfWidth;
  }
  return normalized;
}

export function stepAutoScroll(
  scrollLeft: number,
  deltaPx: number,
  halfWidth: number,
): number {
  if (halfWidth <= 0) {
    return scrollLeft;
  }
  return normalizeLoopScrollLeft(scrollLeft + deltaPx, halfWidth);
}
