import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to enabled, causes video, audio and captions to be blanked when indicated by program
 * metadata.
 */
export const StateBlackoutSlate = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StateBlackoutSlate = (typeof StateBlackoutSlate)[keyof typeof StateBlackoutSlate] | (string & {});

export const stateBlackoutSlateSchema: EnumSchema<StateBlackoutSlate> =
  s.enumOf<StateBlackoutSlate>(StateBlackoutSlate);
