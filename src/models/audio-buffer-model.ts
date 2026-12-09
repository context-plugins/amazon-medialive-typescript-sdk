import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to dvb, uses DVB buffer model for Dolby Digital audio. When set to atsc, the ATSC model
 * is used.
 */
export const AudioBufferModel = {
  Atsc: "ATSC",
  Dvb: "DVB",
} as const;
export type AudioBufferModel = (typeof AudioBufferModel)[keyof typeof AudioBufferModel] | (string & {});

export const audioBufferModelSchema: EnumSchema<AudioBufferModel> =
  s.enumOf<AudioBufferModel>(AudioBufferModel);
