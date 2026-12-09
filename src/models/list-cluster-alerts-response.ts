import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterAlertSchema, type ClusterAlert } from "./cluster-alert.js";

export type ListClusterAlertsResponse = {
  /** The alerts found for this cluster */
  alerts?: ClusterAlert[];
  /** The token to use to retrieve the next page of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listClusterAlertsResponseSchema: Schema<ListClusterAlertsResponse> =
  s.object<ListClusterAlertsResponse>(
    {
      alerts: s.optional(s.array(s.lazy(() => clusterAlertSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alerts: "Alerts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
