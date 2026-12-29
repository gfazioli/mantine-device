export type DeviceType = 'phone' | 'tablet' | 'laptop' | 'watch' | 'browser' | 'window';

/** Default width of each frame, in px. The rest of the drawing is in the style sheet. */
export const FRAME_SIZES: Record<DeviceType, number> = {
  phone: 300,
  tablet: 420,
  laptop: 640,
  watch: 200,
  browser: 720,
  window: 560,
};

const FINISHES = ['graphite', 'silver', 'sand'] as const;

export type DeviceFinish = (typeof FINISHES)[number];

export function isFinish(color: string | undefined): color is DeviceFinish {
  return FINISHES.includes(color as DeviceFinish);
}
