import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the encoder may apply explicit weighted prediction (EWP), an H.264 coding tool
 * that can improve compression. EWP applies a scaling factor and offset to reference frames, which
 * helps when brightness changes between frames, such as during a fade. When this setting is
 * enabled, the encoder decides whether to apply EWP based on the output's other codec settings,
 * such as profile and quality level. We recommend that you keep the default, enabled. When
 * disabled, the encoder never applies EWP.
 */
export const AllowExplicitWeightedPrediction = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type AllowExplicitWeightedPrediction =
  | (typeof AllowExplicitWeightedPrediction)[keyof typeof AllowExplicitWeightedPrediction]
  | (string & {});

export const allowExplicitWeightedPredictionSchema: EnumSchema<AllowExplicitWeightedPrediction> =
  s.enumOf<AllowExplicitWeightedPrediction>(AllowExplicitWeightedPrediction);
