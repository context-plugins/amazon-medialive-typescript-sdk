import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Flicker AQ makes adjustments within each frame to reduce flicker or 'pop' on I-frames. The value
 * to enter in this field depends on the value in the Adaptive quantization field. For more
 * information, see the topic about video adaptive quantization in the MediaLive user guide.
 */
export const FlickerAq = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type FlickerAq = (typeof FlickerAq)[keyof typeof FlickerAq] | (string & {});

export const flickerAqSchema: EnumSchema<FlickerAq> = s.enumOf<FlickerAq>(FlickerAq);
