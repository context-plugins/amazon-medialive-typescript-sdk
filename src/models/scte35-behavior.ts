import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to passthrough, passes any SCTE-35 signals from the input source to this output. */
export const Scte35Behavior = {
  NoPassthrough: "NO_PASSTHROUGH",
  Passthrough: "PASSTHROUGH",
} as const;
export type Scte35Behavior = (typeof Scte35Behavior)[keyof typeof Scte35Behavior] | (string & {});

export const scte35BehaviorSchema: EnumSchema<Scte35Behavior> = s.enumOf<Scte35Behavior>(Scte35Behavior);
