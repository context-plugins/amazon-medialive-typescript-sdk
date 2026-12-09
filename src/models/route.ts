import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Route = {
  /** A CIDR block for one Route. */
  cidr?: string;
  /** The IP address of the Gateway for this route, if applicable. */
  gateway?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeSchema: Schema<Route> = s.object<Route>(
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
