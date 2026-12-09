import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Scene change detection. */
export const SceneChangeDetectH265Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SceneChangeDetectH265Settings =
  | (typeof SceneChangeDetectH265Settings)[keyof typeof SceneChangeDetectH265Settings]
  | (string & {});

export const sceneChangeDetectH265SettingsSchema: EnumSchema<SceneChangeDetectH265Settings> =
  s.enumOf<SceneChangeDetectH265Settings>(SceneChangeDetectH265Settings);
