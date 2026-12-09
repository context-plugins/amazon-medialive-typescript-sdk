import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a
 * channel with one pipeline.
 */
export const ChannelClass = {
  Standard: "STANDARD",
  SinglePipeline: "SINGLE_PIPELINE",
} as const;
export type ChannelClass = (typeof ChannelClass)[keyof typeof ChannelClass] | (string & {});

export const channelClassSchema: EnumSchema<ChannelClass> = s.enumOf<ChannelClass>(ChannelClass);
