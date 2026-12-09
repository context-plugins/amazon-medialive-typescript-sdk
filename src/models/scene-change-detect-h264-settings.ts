import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Scene change detection. - On: inserts I-frames when scene change is detected. - Off: does not
 * force an I-frame when scene change is detected.
 */
export const SceneChangeDetectH264Settings = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type SceneChangeDetectH264Settings =
  | (typeof SceneChangeDetectH264Settings)[keyof typeof SceneChangeDetectH264Settings]
  | (string & {});

export const sceneChangeDetectH264SettingsSchema: EnumSchema<SceneChangeDetectH264Settings> =
  s.enumOf<SceneChangeDetectH264Settings>(SceneChangeDetectH264Settings);
