import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the ChannelPlacementGroup. */
export const StateAwsElementalMediaLiveChannelplacementgroupsApi = {
  Unassigned: "UNASSIGNED",
  Assigning: "ASSIGNING",
  Assigned: "ASSIGNED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Deleted: "DELETED",
  Unassigning: "UNASSIGNING",
} as const;
export type StateAwsElementalMediaLiveChannelplacementgroupsApi =
  | (typeof StateAwsElementalMediaLiveChannelplacementgroupsApi)[keyof typeof StateAwsElementalMediaLiveChannelplacementgroupsApi]
  | (string & {});

export const stateAwsElementalMediaLiveChannelplacementgroupsApiSchema: EnumSchema<StateAwsElementalMediaLiveChannelplacementgroupsApi> =
  s.enumOf<StateAwsElementalMediaLiveChannelplacementgroupsApi>(
    StateAwsElementalMediaLiveChannelplacementgroupsApi,
  );
