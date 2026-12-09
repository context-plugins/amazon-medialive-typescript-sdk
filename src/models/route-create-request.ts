import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouteCreateRequest = {
  /** A CIDR block for one Route. */
  cidr?: string;
  /** The IP address of the Gateway for this route, if applicable. */
  gateway?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeCreateRequestSchema: Schema<RouteCreateRequest> = s.object<RouteCreateRequest>(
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
