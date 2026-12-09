import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the SCTE-35 input should be the active input or a fixed input. */
export const ModeAwsElementalMediaLiveProdApi = {
  Fixed: "FIXED",
  FollowActive: "FOLLOW_ACTIVE",
} as const;
export type ModeAwsElementalMediaLiveProdApi =
  | (typeof ModeAwsElementalMediaLiveProdApi)[keyof typeof ModeAwsElementalMediaLiveProdApi]
  | (string & {});

export const modeAwsElementalMediaLiveProdApiSchema: EnumSchema<ModeAwsElementalMediaLiveProdApi> =
  s.enumOf<ModeAwsElementalMediaLiveProdApi>(ModeAwsElementalMediaLiveProdApi);
