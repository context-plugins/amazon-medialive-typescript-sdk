import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexOutputDestinationSchema,
  type MultiplexOutputDestination,
} from "./multiplex-output-destination.js";
import { multiplexSettingsSchema, type MultiplexSettings } from "./multiplex-settings.js";
import {
  stateStartMultiplexResponseSchema,
  type StateStartMultiplexResponse,
} from "./state-start-multiplex-response.js";

export type StartMultiplexResponseAwsElementalMediaLiveStartApi = {
  /** The unique arn of the multiplex. */
  arn?: string;
  /** A list of availability zones for the multiplex. */
  availabilityZones?: string[];
  /** A list of the multiplex output destinations. */
  destinations?: MultiplexOutputDestination[];
  /** The unique id of the multiplex. */
  id?: string;
  multiplexSettings?: MultiplexSettings;
  /** The name of the multiplex. */
  name?: string;
  /** The number of currently healthy pipelines. */
  pipelinesRunningCount?: number;
  /** The number of programs in the multiplex. */
  programCount?: number;
  /** The current state of the multiplex. */
  state?: StateStartMultiplexResponse;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMultiplexResponseAwsElementalMediaLiveStartApiSchema: Schema<StartMultiplexResponseAwsElementalMediaLiveStartApi> =
  s.object<StartMultiplexResponseAwsElementalMediaLiveStartApi>(
    {
      arn: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.string())),
      destinations: s.optional(s.array(s.lazy(() => multiplexOutputDestinationSchema))),
      id: s.optional(s.string()),
      multiplexSettings: s.optional(s.lazy(() => multiplexSettingsSchema)),
      name: s.optional(s.string()),
      pipelinesRunningCount: s.optional(s.int()),
      programCount: s.optional(s.int()),
      state: s.optional(s.lazy(() => stateStartMultiplexResponseSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        availabilityZones: "AvailabilityZones",
        destinations: "Destinations",
        id: "Id",
        multiplexSettings: "MultiplexSettings",
        name: "Name",
        pipelinesRunningCount: "PipelinesRunningCount",
        programCount: "ProgramCount",
        state: "State",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
