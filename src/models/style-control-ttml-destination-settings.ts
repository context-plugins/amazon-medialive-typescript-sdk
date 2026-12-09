import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls the source of style and position information for the output captions. PASSTHROUGH -
 * Preserve the style and position from the source captions. USE_CONFIGURED - Don't pass through the
 * style. The output captions will use the default styling. MANUAL - Applies the specified styling
 * and positioning. All other styling and positioning is given default values.
 */
export const StyleControlTtmlDestinationSettings = {
  Passthrough: "PASSTHROUGH",
  UseConfigured: "USE_CONFIGURED",
  Manual: "MANUAL",
} as const;
export type StyleControlTtmlDestinationSettings =
  | (typeof StyleControlTtmlDestinationSettings)[keyof typeof StyleControlTtmlDestinationSettings]
  | (string & {});

export const styleControlTtmlDestinationSettingsSchema: EnumSchema<StyleControlTtmlDestinationSettings> =
  s.enumOf<StyleControlTtmlDestinationSettings>(StyleControlTtmlDestinationSettings);
