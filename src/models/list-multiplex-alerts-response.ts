import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplexAlertSchema, type MultiplexAlert } from "./multiplex-alert.js";

export type ListMultiplexAlertsResponse = {
  /** The alerts found for this multiplex */
  alerts?: MultiplexAlert[];
  /** The token to use to retrieve the next page of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMultiplexAlertsResponseSchema: Schema<ListMultiplexAlertsResponse> =
  s.object<ListMultiplexAlertsResponse>(
    {
      alerts: s.optional(s.array(s.lazy(() => multiplexAlertSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alerts: "Alerts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
