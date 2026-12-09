import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputRequestDestinationRouteSchema,
  type InputRequestDestinationRoute,
} from "./input-request-destination-route.js";

export type InputDestinationRequest = {
  /** A unique name for the location the RTMP stream is being pushed to. */
  streamName?: string;
  /** If the push input has an input location of ON-PREM, ID the ID of the attached network. */
  network?: string;
  /**
   * If the push input has an input location of ON-PREM it's a requirement to specify what the route
   * of the input is going to be on the customer local network.
   */
  networkRoutes?: InputRequestDestinationRoute[];
  /**
   * If the push input has an input location of ON-PREM it's optional to specify what the ip address
   * of the input is going to be on the customer local network.
   */
  staticIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDestinationRequestSchema: Schema<InputDestinationRequest> =
  s.object<InputDestinationRequest>(
    {
      streamName: s.optional(s.string()),
      network: s.optional(s.string()),
      networkRoutes: s.optional(s.array(s.lazy(() => inputRequestDestinationRouteSchema))),
      staticIpAddress: s.optional(s.string()),
      _keysMap: {
        streamName: "StreamName",
        network: "Network",
        networkRoutes: "NetworkRoutes",
        staticIpAddress: "StaticIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
