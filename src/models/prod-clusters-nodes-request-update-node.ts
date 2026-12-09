import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  roleProdClustersNodesRequestSchema,
  type RoleProdClustersNodesRequest,
} from "./role-prod-clusters-nodes-request.js";
import {
  sdiSourceMappingUpdateRequestSchema,
  type SdiSourceMappingUpdateRequest,
} from "./sdi-source-mapping-update-request.js";

export type ProdClustersNodesRequestUpdateNode = {
  /**
   * Include this parameter only if you want to change the current name of the Node. Specify a name
   * that is unique in the Cluster. You can't change the name. Names are case-sensitive.
   */
  name?: string;
  /**
   * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding.
   * BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.
   */
  role?: RoleProdClustersNodesRequest;
  /** The mappings of a SDI capture card port to a logical SDI data stream */
  sdiSourceMappings?: SdiSourceMappingUpdateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodClustersNodesRequestUpdateNodeSchema: Schema<ProdClustersNodesRequestUpdateNode> =
  s.object<ProdClustersNodesRequestUpdateNode>(
    {
      name: s.optional(s.string()),
      role: s.optional(s.lazy(() => roleProdClustersNodesRequestSchema)),
      sdiSourceMappings: s.optional(s.array(s.lazy(() => sdiSourceMappingUpdateRequestSchema))),
      _keysMap: {
        name: "Name",
        role: "Role",
        sdiSourceMappings: "SdiSourceMappings",
      },
    },
    { additionalProperties: s.json() },
  );
