import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPoolCreateRequestSchema, type IpPoolCreateRequest } from "./ip-pool-create-request.js";
import { routeCreateRequestSchema, type RouteCreateRequest } from "./route-create-request.js";

export type ProdNetworksRequest = {
  /**
   * An array of IpPoolCreateRequests that identify a collection of IP addresses in your network
   * that you want to reserve for use in MediaLive Anywhere. MediaLiveAnywhere uses these IP
   * addresses for Push inputs (in both Bridge and NATnetworks) and for output destinations (only in
   * Bridge networks). EachIpPoolUpdateRequest specifies one CIDR block.
   */
  ipPools?: IpPoolCreateRequest[];
  /**
   * Specify a name that is unique in the AWS account. We recommend that you assign a name that
   * hints at the type of traffic on the network. Names are case-sensitive.
   */
  name?: string;
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /**
   * An array of routes that MediaLive Anywhere needs to know about in order to route encoding
   * traffic.
   */
  routes?: RouteCreateRequest[];
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodNetworksRequestSchema: Schema<ProdNetworksRequest> = s.object<ProdNetworksRequest>(
  {
    ipPools: s.optional(s.array(s.lazy(() => ipPoolCreateRequestSchema))),
    name: s.optional(s.string()),
    requestId: s.optional(s.string()),
    routes: s.optional(s.array(s.lazy(() => routeCreateRequestSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      ipPools: "IpPools",
      name: "Name",
      requestId: "RequestId",
      routes: "Routes",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
