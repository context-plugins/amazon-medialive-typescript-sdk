import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the Node. */
export const StateAwsElementalMediaLiveNodesApi = {
  Created: "CREATED",
  Registering: "REGISTERING",
  ReadyToActivate: "READY_TO_ACTIVATE",
  RegistrationFailed: "REGISTRATION_FAILED",
  ActivationFailed: "ACTIVATION_FAILED",
  Active: "ACTIVE",
  Ready: "READY",
  InUse: "IN_USE",
  Deregistering: "DEREGISTERING",
  Draining: "DRAINING",
  DeregistrationFailed: "DEREGISTRATION_FAILED",
  Deregistered: "DEREGISTERED",
} as const;
export type StateAwsElementalMediaLiveNodesApi =
  | (typeof StateAwsElementalMediaLiveNodesApi)[keyof typeof StateAwsElementalMediaLiveNodesApi]
  | (string & {});

export const stateAwsElementalMediaLiveNodesApiSchema: EnumSchema<StateAwsElementalMediaLiveNodesApi> =
  s.enumOf<StateAwsElementalMediaLiveNodesApi>(StateAwsElementalMediaLiveNodesApi);
