import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When set to sendEos, send EOS signal to IIS server when stopping the event */
export const EventStopBehavior = {
  None: "NONE",
  SendEos: "SEND_EOS",
} as const;
export type EventStopBehavior = (typeof EventStopBehavior)[keyof typeof EventStopBehavior] | (string & {});

export const eventStopBehaviorSchema: EnumSchema<EventStopBehavior> =
  s.enumOf<EventStopBehavior>(EventStopBehavior);
