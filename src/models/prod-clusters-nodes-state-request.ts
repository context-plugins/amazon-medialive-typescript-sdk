import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateProdClustersNodesStateRequestSchema,
  type StateProdClustersNodesStateRequest,
} from "./state-prod-clusters-nodes-state-request.js";

export type ProdClustersNodesStateRequest = {
  /**
   * The state to apply to the Node. Set to ACTIVE (COMMISSIONED) to indicate that the Node is
   * deployable. MediaLive Anywhere will consider this node it needs a Node to run a Channel on, or
   * when it needs a Node to promote from a backup node to an active node. Set to DRAINING to
   * isolate the Node so that MediaLive Anywhere won't use it.
   */
  state?: StateProdClustersNodesStateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersNodesStateRequestSchema: Schema<ProdClustersNodesStateRequest> =
  s.object<ProdClustersNodesStateRequest>(
    {
      state: s.optional(s.lazy(() => stateProdClustersNodesStateRequestSchema)),
      _keysMap: {
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
