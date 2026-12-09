import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids. If set
 * to useConfigured, ARIB Captions will be on the configured pid number.
 */
export const AribCaptionsPidControl = {
  Auto: "AUTO",
  UseConfigured: "USE_CONFIGURED",
} as const;
export type AribCaptionsPidControl =
  | (typeof AribCaptionsPidControl)[keyof typeof AribCaptionsPidControl]
  | (string & {});

export const aribCaptionsPidControlSchema: EnumSchema<AribCaptionsPidControl> =
  s.enumOf<AribCaptionsPidControl>(AribCaptionsPidControl);
