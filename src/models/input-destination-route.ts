import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDestinationRoute = {
  /** The CIDR of the route. */
  cidr?: string;
  /** An optional gateway for the route. */
  gateway?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDestinationRouteSchema: Schema<InputDestinationRoute> = s.object<InputDestinationRoute>(
  {
    cidr: s.optional(s.string()),
    gateway: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
      gateway: "Gateway",
    },
  },
  { additionalProperties: s.json() },
);
