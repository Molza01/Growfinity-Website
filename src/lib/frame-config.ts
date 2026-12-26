export const FRAME_COUNT = 120;
const FRAME_BASE_URL = "/images/hero";

export const getFrameUrl = (index: number): string =>
  `${FRAME_BASE_URL}/frame-${String(index).padStart(4, "0")}.webp`;
