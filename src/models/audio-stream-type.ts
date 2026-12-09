import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to
 * dvb, uses stream type = 0x06.
 */
export const AudioStreamType = {
  Atsc: "ATSC",
  Dvb: "DVB",
} as const;
export type AudioStreamType = (typeof AudioStreamType)[keyof typeof AudioStreamType] | (string & {});

export const audioStreamTypeSchema: EnumSchema<AudioStreamType> = s.enumOf<AudioStreamType>(AudioStreamType);
