import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventType = {
  MedialiveMultiplexAlert: "MEDIALIVE_MULTIPLEX_ALERT",
  MedialiveMultiplexStateChange: "MEDIALIVE_MULTIPLEX_STATE_CHANGE",
  MedialiveChannelAlert: "MEDIALIVE_CHANNEL_ALERT",
  MedialiveChannelInputChange: "MEDIALIVE_CHANNEL_INPUT_CHANGE",
  MedialiveChannelStateChange: "MEDIALIVE_CHANNEL_STATE_CHANGE",
  MediapackageInputNotification: "MEDIAPACKAGE_INPUT_NOTIFICATION",
  MediapackageKeyProviderNotification: "MEDIAPACKAGE_KEY_PROVIDER_NOTIFICATION",
  MediapackageHarvestJobNotification: "MEDIAPACKAGE_HARVEST_JOB_NOTIFICATION",
  SignalMapActiveAlarm: "SIGNAL_MAP_ACTIVE_ALARM",
  MediaconnectAlert: "MEDIACONNECT_ALERT",
  MediaconnectSourceHealth: "MEDIACONNECT_SOURCE_HEALTH",
  MediaconnectOutputHealth: "MEDIACONNECT_OUTPUT_HEALTH",
  MediaconnectFlowStatusChange: "MEDIACONNECT_FLOW_STATUS_CHANGE",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);
