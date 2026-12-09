import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nodeInterfaceMappingSchema, type NodeInterfaceMapping } from "./node-interface-mapping.js";
import {
  roleProdClustersNodeRegistrationScriptRequestSchema,
  type RoleProdClustersNodeRegistrationScriptRequest,
} from "./role-prod-clusters-node-registration-script-request.js";

export type ProdClustersNodeRegistrationScriptRequest = {
  /**
   * If you're generating a re-registration script for an already existing node, this is where you
   * provide the id.
   */
  id?: string;
  /**
   * Specify a pattern for MediaLive Anywhere to use to assign a name to each Node in the Cluster.
   * The pattern can include the variables $hn (hostname of the node hardware) and $ts for the date
   * and time that the Node is created, in UTC (for example, 2024-08-20T23:35:12Z).
   */
  name?: string;
  /** Documentation update needed */
  nodeInterfaceMappings?: NodeInterfaceMapping[];
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding.
   * BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.
   */
  role?: RoleProdClustersNodeRegistrationScriptRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersNodeRegistrationScriptRequestSchema: Schema<ProdClustersNodeRegistrationScriptRequest> =
  s.object<ProdClustersNodeRegistrationScriptRequest>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      nodeInterfaceMappings: s.optional(s.array(s.lazy(() => nodeInterfaceMappingSchema))),
      requestId: s.optional(s.string()),
      role: s.optional(s.lazy(() => roleProdClustersNodeRegistrationScriptRequestSchema)),
      _keysMap: {
        id: "Id",
        name: "Name",
        nodeInterfaceMappings: "NodeInterfaceMappings",
        requestId: "RequestId",
        role: "Role",
      },
    },
    { additionalProperties: s.json() },
  );
