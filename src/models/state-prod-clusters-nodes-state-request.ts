import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state to apply to the Node. Set to ACTIVE (COMMISSIONED) to indicate that the Node is
 * deployable. MediaLive Anywhere will consider this node it needs a Node to run a Channel on, or
 * when it needs a Node to promote from a backup node to an active node. Set to DRAINING to isolate
 * the Node so that MediaLive Anywhere won't use it.
 */
export const StateProdClustersNodesStateRequest = {
  Active: "ACTIVE",
  Draining: "DRAINING",
} as const;
export type StateProdClustersNodesStateRequest =
  | (typeof StateProdClustersNodesStateRequest)[keyof typeof StateProdClustersNodesStateRequest]
  | (string & {});

export const stateProdClustersNodesStateRequestSchema: EnumSchema<StateProdClustersNodesStateRequest> =
  s.enumOf<StateProdClustersNodesStateRequest>(StateProdClustersNodesStateRequest);
