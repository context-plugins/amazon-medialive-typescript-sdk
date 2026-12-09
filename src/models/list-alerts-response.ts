import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelAlertSchema, type ChannelAlert } from "./channel-alert.js";

export type ListAlertsResponse = {
  /** The alerts found for this channel */
  alerts?: ChannelAlert[];
  /** The token to use to retrieve the next page of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAlertsResponseSchema: Schema<ListAlertsResponse> = s.object<ListAlertsResponse>(
  {
    alerts: s.optional(s.array(s.lazy(() => channelAlertSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      alerts: "Alerts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
