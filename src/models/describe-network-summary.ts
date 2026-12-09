import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPoolSchema, type IpPool } from "./ip-pool.js";
import { routeSchema, type Route } from "./route.js";
import { stateCreatingActiveIdleSchema, type StateCreatingActiveIdle } from "./state-creating-active-idle.js";

export type DescribeNetworkSummary = {
  /** The ARN of this Network. It is automatically assigned when the Network is created. */
  arn?: string;
  associatedClusterIds?: string[];
  /**
   * The ID of the Network. Unique in the AWS account. The ID is the resource-id portion of the ARN.
   */
  id?: string;
  /**
   * An array of IpPools in your organization's network that identify a collection of IP addresses
   * in your organization's network that are reserved for use in MediaLive Anywhere. MediaLive
   * Anywhere uses these IP addresses for Push inputs (in both Bridge and NAT networks) and for
   * output destinations (only in Bridge networks). Each IpPool specifies one CIDR block.
   */
  ipPools?: IpPool[];
  /** The name that you specified for this Network. */
  name?: string;
  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding
   * traffic.
   */
  routes?: Route[];
  /** The current state of the Network. Only MediaLive Anywhere can change the state. */
  state?: StateCreatingActiveIdle;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkSummarySchema: Schema<DescribeNetworkSummary> = s.object<DescribeNetworkSummary>(
  {
    arn: s.optional(s.string()),
    associatedClusterIds: s.optional(s.array(s.string())),
    id: s.optional(s.string()),
    ipPools: s.optional(s.array(s.lazy(() => ipPoolSchema))),
    name: s.optional(s.string()),
    routes: s.optional(s.array(s.lazy(() => routeSchema))),
    state: s.optional(s.lazy(() => stateCreatingActiveIdleSchema)),
    _keysMap: {
      arn: "Arn",
      associatedClusterIds: "AssociatedClusterIds",
      id: "Id",
      ipPools: "IpPools",
      name: "Name",
      routes: "Routes",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
