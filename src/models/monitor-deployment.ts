import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type MonitorDeployment = {
  /** URI associated with a signal map's monitor deployment. */
  detailsUri?: string;
  /** Error message associated with a failed monitor deployment of a signal map. */
  errorMessage?: string;
  status: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorDeploymentSchema: Schema<MonitorDeployment> = s.object<MonitorDeployment>(
  {
    detailsUri: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    status: statusSchema,
    _keysMap: {
      detailsUri: "DetailsUri",
      errorMessage: "ErrorMessage",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
