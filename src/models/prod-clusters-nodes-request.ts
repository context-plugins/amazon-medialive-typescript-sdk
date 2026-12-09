import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nodeInterfaceMappingCreateRequestSchema,
  type NodeInterfaceMappingCreateRequest,
} from "./node-interface-mapping-create-request.js";
import {
  roleProdClustersNodesRequestSchema,
  type RoleProdClustersNodesRequest,
} from "./role-prod-clusters-nodes-request.js";

export type ProdClustersNodesRequest = {
  /** The user-specified name of the Node to be created. */
  name?: string;
  /** Documentation update needed */
  nodeInterfaceMappings?: NodeInterfaceMappingCreateRequest[];
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding.
   * BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.
   */
  role?: RoleProdClustersNodesRequest;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersNodesRequestSchema: Schema<ProdClustersNodesRequest> =
  s.object<ProdClustersNodesRequest>(
    {
      name: s.optional(s.string()),
      nodeInterfaceMappings: s.optional(s.array(s.lazy(() => nodeInterfaceMappingCreateRequestSchema))),
      requestId: s.optional(s.string()),
      role: s.optional(s.lazy(() => roleProdClustersNodesRequestSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        nodeInterfaceMappings: "NodeInterfaceMappings",
        requestId: "RequestId",
        role: "Role",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
