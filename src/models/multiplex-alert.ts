import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type MultiplexAlert = {
  /** The type of the alert */
  alertType?: string;
  /** The time when the alert was cleared */
  clearedTimestamp?: Date;
  /** The unique ID for this alert instance */
  id?: string;
  /** The user facing alert message which can have more context */
  message?: string;
  /** The ID of the pipeline this alert is associated with */
  pipelineId?: string;
  /** The time when the alert was set */
  setTimestamp?: Date;
  /** The state of the alert */
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexAlertSchema: Schema<MultiplexAlert> = s.object<MultiplexAlert>(
  {
    alertType: s.optional(s.string()),
    clearedTimestamp: s.optional(s.dateTime()),
    id: s.optional(s.string()),
    message: s.optional(s.string()),
    pipelineId: s.optional(s.string()),
    setTimestamp: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateSchema)),
    _keysMap: {
      alertType: "AlertType",
      clearedTimestamp: "ClearedTimestamp",
      id: "Id",
      message: "Message",
      pipelineId: "PipelineId",
      setTimestamp: "SetTimestamp",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
