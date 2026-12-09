import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the
 * same Live Event is used without changing the publishing point, clients might see cached video
 * from the previous run. Options: - "useConfigured" - use the value provided in eventId -
 * "useTimestamp" - generate and send an event ID based on the current timestamp - "noEventId" - do
 * not send an event ID to the IIS server.
 */
export const EventIdMode = {
  NoEventId: "NO_EVENT_ID",
  UseConfigured: "USE_CONFIGURED",
  UseTimestamp: "USE_TIMESTAMP",
} as const;
export type EventIdMode = (typeof EventIdMode)[keyof typeof EventIdMode] | (string & {});

export const eventIdModeSchema: EnumSchema<EventIdMode> = s.enumOf<EventIdMode>(EventIdMode);
