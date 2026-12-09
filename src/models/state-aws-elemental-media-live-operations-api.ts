import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When set to enabled, causes video, audio and captions to be blanked when insertion metadata is
 * added.
 */
export const StateAwsElementalMediaLiveOperationsApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StateAwsElementalMediaLiveOperationsApi =
  | (typeof StateAwsElementalMediaLiveOperationsApi)[keyof typeof StateAwsElementalMediaLiveOperationsApi]
  | (string & {});

export const stateAwsElementalMediaLiveOperationsApiSchema: EnumSchema<StateAwsElementalMediaLiveOperationsApi> =
  s.enumOf<StateAwsElementalMediaLiveOperationsApi>(StateAwsElementalMediaLiveOperationsApi);
