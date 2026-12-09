import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output attachment type of the input device. Specifies MEDIACONNECT_FLOW if this device is the
 * source for a MediaConnect flow. Specifies MEDIALIVE_INPUT if this device is the source for a
 * MediaLive input.
 */
export const OutputType = {
  None: "NONE",
  MedialiveInput: "MEDIALIVE_INPUT",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
} as const;
export type OutputType = (typeof OutputType)[keyof typeof OutputType] | (string & {});

export const outputTypeSchema: EnumSchema<OutputType> = s.enumOf<OutputType>(OutputType);
