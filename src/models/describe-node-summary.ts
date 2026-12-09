import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStateSchema, type ConnectionState } from "./connection-state.js";
import { nodeInterfaceMappingSchema, type NodeInterfaceMapping } from "./node-interface-mapping.js";
import { roleSchema, type Role } from "./role.js";
import { sdiSourceMappingSchema, type SdiSourceMapping } from "./sdi-source-mapping.js";
import {
  stateAwsElementalMediaLiveNodesApiSchema,
  type StateAwsElementalMediaLiveNodesApi,
} from "./state-aws-elemental-media-live-nodes-api.js";

export type DescribeNodeSummary = {
  /** The ARN of the Node. It is automatically assigned when the Node is created. */
  arn?: string;
  /**
   * An array of IDs. Each ID is one ChannelPlacementGroup that is associated with this Node. Empty
   * if the Node is not yet associated with any groups.
   */
  channelPlacementGroups?: string[];
  /** The ID of the Cluster that the Node belongs to. */
  clusterId?: string;
  /** The current connection state of the Node. */
  connectionState?: ConnectionState;
  /**
   * The unique ID of the Node. Unique in the Cluster. The ID is the resource-id portion of the ARN.
   */
  id?: string;
  /** The EC2 ARN of the Instance associated with the Node. */
  instanceArn?: string;
  /**
   * At the routing layer will get it from the callerId/context for use with bring your own device.
   */
  managedInstanceId?: string;
  /** The name that you specified for the Node. */
  name?: string;
  /** Documentation update needed */
  nodeInterfaceMappings?: NodeInterfaceMapping[];
  /**
   * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available
   * for encoding. BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node
   * fails.
   */
  role?: Role;
  /** The current state of the Node. */
  state?: StateAwsElementalMediaLiveNodesApi;
  /**
   * An array of SDI source mappings. Each mapping connects one logical SdiSource to the physical
   * SDI card and port that the physical SDI source uses.
   */
  sdiSourceMappings?: SdiSourceMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNodeSummarySchema: Schema<DescribeNodeSummary> = s.object<DescribeNodeSummary>(
  {
    arn: s.optional(s.string()),
    channelPlacementGroups: s.optional(s.array(s.string())),
    clusterId: s.optional(s.string()),
    connectionState: s.optional(s.lazy(() => connectionStateSchema)),
    id: s.optional(s.string()),
    instanceArn: s.optional(s.string()),
    managedInstanceId: s.optional(s.string()),
    name: s.optional(s.string()),
    nodeInterfaceMappings: s.optional(s.array(s.lazy(() => nodeInterfaceMappingSchema))),
    role: s.optional(s.lazy(() => roleSchema)),
    state: s.optional(s.lazy(() => stateAwsElementalMediaLiveNodesApiSchema)),
    sdiSourceMappings: s.optional(s.array(s.lazy(() => sdiSourceMappingSchema))),
    _keysMap: {
      arn: "Arn",
      channelPlacementGroups: "ChannelPlacementGroups",
      clusterId: "ClusterId",
      connectionState: "ConnectionState",
      id: "Id",
      instanceArn: "InstanceArn",
      managedInstanceId: "ManagedInstanceId",
      name: "Name",
      nodeInterfaceMappings: "NodeInterfaceMappings",
      role: "Role",
      state: "State",
      sdiSourceMappings: "SdiSourceMappings",
    },
  },
  { additionalProperties: s.json() },
);
