import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterDestination = {
  /** The Availability Zone (AZ) names of the AZs this destination is created in. */
  availabilityZoneName?: string;
  /** ARN of the output from MediaConnect Router currently connected to this input. */
  routerOutputArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerDestinationSchema: Schema<RouterDestination> = s.object<RouterDestination>(
  {
    availabilityZoneName: s.optional(s.string()),
    routerOutputArn: s.optional(s.string()),
    _keysMap: {
      availabilityZoneName: "AvailabilityZoneName",
      routerOutputArn: "RouterOutputArn",
    },
  },
  { additionalProperties: s.json() },
);
