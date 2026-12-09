import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type ClusterAlert = {
  /** The type of the alert */
  alertType?: string;
  /** The ID of the channel this alert is associated with */
  channelId?: string;
  /** The time when the alert was cleared */
  clearedTimestamp?: Date;
  /** The further subtype of this alert */
  id?: string;
  /** The user facing alert message which can have more context */
  message?: string;
  /** The ID of the node this alert is associated with */
  nodeId?: string;
  /** The time when the alert was set */
  setTimestamp?: Date;
  /** The state of the alert */
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterAlertSchema: Schema<ClusterAlert> = s.object<ClusterAlert>(
  {
    alertType: s.optional(s.string()),
    channelId: s.optional(s.string()),
    clearedTimestamp: s.optional(s.dateTime()),
    id: s.optional(s.string()),
    message: s.optional(s.string()),
    nodeId: s.optional(s.string()),
    setTimestamp: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateSchema)),
    _keysMap: {
      alertType: "AlertType",
      channelId: "ChannelId",
      clearedTimestamp: "ClearedTimestamp",
      id: "Id",
      message: "Message",
      nodeId: "NodeId",
      setTimestamp: "SetTimestamp",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
