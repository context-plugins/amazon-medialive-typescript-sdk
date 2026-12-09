import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPoolUpdateRequestSchema, type IpPoolUpdateRequest } from "./ip-pool-update-request.js";
import { routeUpdateRequestSchema, type RouteUpdateRequest } from "./route-update-request.js";

export type ProdNetworksRequestUpdateNetwork = {
  /**
   * Include this parameter only if you want to change the pool of IP addresses in the network. An
   * array of IpPoolCreateRequests that identify a collection of IP addresses in this network that
   * you want to reserve for use in MediaLive Anywhere. MediaLive Anywhere uses these IP addresses
   * for Push inputs (in both Bridge and NAT networks) and for output destinations (only in Bridge
   * networks). Each IpPoolUpdateRequest specifies one CIDR block.
   */
  ipPools?: IpPoolUpdateRequest[];
  /**
   * Include this parameter only if you want to change the name of the Network. Specify a name that
   * is unique in the AWS account. Names are case-sensitive.
   */
  name?: string;
  /**
   * Include this parameter only if you want to change or add routes in the Network. An array of
   * Routes that MediaLive Anywhere needs to know about in order to route encoding traffic.
   */
  routes?: RouteUpdateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodNetworksRequestUpdateNetworkSchema: Schema<ProdNetworksRequestUpdateNetwork> =
  s.object<ProdNetworksRequestUpdateNetwork>(
    {
      ipPools: s.optional(s.array(s.lazy(() => ipPoolUpdateRequestSchema))),
      name: s.optional(s.string()),
      routes: s.optional(s.array(s.lazy(() => routeUpdateRequestSchema))),
      _keysMap: {
        ipPools: "IpPools",
        name: "Name",
        routes: "Routes",
      },
    },
    { additionalProperties: s.json() },
  );
