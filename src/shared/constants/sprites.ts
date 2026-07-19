/**
 * Sprite manifest — single source of truth for static art asset paths.
 *
 * Every file here was cropped from the design source material by
 * `scripts/extract-sprites.py` and lives in `public/assets/sprites/`.
 * Add new sprites there, not by hardcoding paths elsewhere in the app.
 */

const SPRITE_BASE = "/assets/sprites";

export const sprites = {
  player: `${SPRITE_BASE}/player.png`,
  robot: `${SPRITE_BASE}/robot.png`,
  bomb: `${SPRITE_BASE}/bomb.png`,
  grass: `${SPRITE_BASE}/grass.png`,
  crate: `${SPRITE_BASE}/crate.png`,
  star: `${SPRITE_BASE}/star.png`,
  stone: `${SPRITE_BASE}/stone.png`,
  wall: `${SPRITE_BASE}/wall.png`,
  water: `${SPRITE_BASE}/water.png`,
  bush: `${SPRITE_BASE}/bush.png`,
  flower: `${SPRITE_BASE}/flower.png`,
} as const;

export type SpriteName = keyof typeof sprites;
