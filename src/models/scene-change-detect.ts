import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether MediaLive inserts I-frames when it detects a scene change. ENABLED or DISABLED.
 */
export const SceneChangeDetect = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SceneChangeDetect = (typeof SceneChangeDetect)[keyof typeof SceneChangeDetect] | (string & {});

export const sceneChangeDetectSchema: EnumSchema<SceneChangeDetect> =
  s.enumOf<SceneChangeDetect>(SceneChangeDetect);
