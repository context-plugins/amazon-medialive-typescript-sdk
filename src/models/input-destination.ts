import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputDestinationRouteSchema, type InputDestinationRoute } from "./input-destination-route.js";
import { inputDestinationVpcSchema, type InputDestinationVpc } from "./input-destination-vpc.js";

export type InputDestination = {
  /**
   * The system-generated static IP address of endpoint. It remains fixed for the lifetime of the
   * input.
   */
  ip?: string;
  /** The port number for the input. */
  port?: string;
  /** This represents the endpoint that the customer stream will be pushed to. */
  url?: string;
  vpc?: InputDestinationVpc;
  /** The ID of the attached network. */
  network?: string;
  /**
   * If the push input has an input location of ON-PREM it's a requirement to specify what the route
   * of the input is going to be on the customer local network.
   */
  networkRoutes?: InputDestinationRoute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDestinationSchema: Schema<InputDestination> = s.object<InputDestination>(
  {
    ip: s.optional(s.string()),
    port: s.optional(s.string()),
    url: s.optional(s.string()),
    vpc: s.optional(s.lazy(() => inputDestinationVpcSchema)),
    network: s.optional(s.string()),
    networkRoutes: s.optional(s.array(s.lazy(() => inputDestinationRouteSchema))),
    _keysMap: {
      ip: "Ip",
      port: "Port",
      url: "Url",
      vpc: "Vpc",
      network: "Network",
      networkRoutes: "NetworkRoutes",
    },
  },
  { additionalProperties: s.json() },
);
