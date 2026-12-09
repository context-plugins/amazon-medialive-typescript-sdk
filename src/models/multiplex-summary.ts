import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexSettingsSummarySchema,
  type MultiplexSettingsSummary,
} from "./multiplex-settings-summary.js";
import {
  stateCreatingWithoutUpdatingSchema,
  type StateCreatingWithoutUpdating,
} from "./state-creating-without-updating.js";

export type MultiplexSummary = {
  /** The unique arn of the multiplex. */
  arn?: string;
  /** A list of availability zones for the multiplex. */
  availabilityZones?: string[];
  /** The unique id of the multiplex. */
  id?: string;
  multiplexSettings?: MultiplexSettingsSummary;
  /** The name of the multiplex. */
  name?: string;
  /** The number of currently healthy pipelines. */
  pipelinesRunningCount?: number;
  /** The number of programs in the multiplex. */
  programCount?: number;
  /** The current state of the multiplex. */
  state?: StateCreatingWithoutUpdating;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexSummarySchema: Schema<MultiplexSummary> = s.object<MultiplexSummary>(
  {
    arn: s.optional(s.string()),
    availabilityZones: s.optional(s.array(s.string())),
    id: s.optional(s.string()),
    multiplexSettings: s.optional(s.lazy(() => multiplexSettingsSummarySchema)),
    name: s.optional(s.string()),
    pipelinesRunningCount: s.optional(s.int()),
    programCount: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateCreatingWithoutUpdatingSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      arn: "Arn",
      availabilityZones: "AvailabilityZones",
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
