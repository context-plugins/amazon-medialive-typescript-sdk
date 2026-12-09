import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** If set to passthrough, passes any KLV data from the input source to this output. */
export const KlvBehavior = {
  NoPassthrough: "NO_PASSTHROUGH",
  Passthrough: "PASSTHROUGH",
} as const;
export type KlvBehavior = (typeof KlvBehavior)[keyof typeof KlvBehavior] | (string & {});

export const klvBehaviorSchema: EnumSchema<KlvBehavior> = s.enumOf<KlvBehavior>(KlvBehavior);
