import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to ENABLED to enable ID3 metadata insertion. To include metadata, you configure other
 * parameters in the output group, or you add an ID3 action to the channel schedule.
 */
export const Id3Behavior = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type Id3Behavior = (typeof Id3Behavior)[keyof typeof Id3Behavior] | (string & {});

export const id3BehaviorSchema: EnumSchema<Id3Behavior> = s.enumOf<Id3Behavior>(Id3Behavior);
