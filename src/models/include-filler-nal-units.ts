import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only when the rate control mode (in the codec settings) is CBR (constant bit rate).
 * Controls whether the RTMP output stream is padded (with FILL NAL units) in order to achieve a
 * constant bit rate that is truly constant. When there is no padding, the bandwidth varies (up to
 * the bitrate value in the codec settings). We recommend that you choose Auto.
 */
export const IncludeFillerNalUnits = {
  Auto: "AUTO",
  Drop: "DROP",
  Include: "INCLUDE",
} as const;
export type IncludeFillerNalUnits =
  | (typeof IncludeFillerNalUnits)[keyof typeof IncludeFillerNalUnits]
  | (string & {});

export const includeFillerNalUnitsSchema: EnumSchema<IncludeFillerNalUnits> =
  s.enumOf<IncludeFillerNalUnits>(IncludeFillerNalUnits);
