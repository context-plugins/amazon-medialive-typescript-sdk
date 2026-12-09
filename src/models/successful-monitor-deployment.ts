import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type SuccessfulMonitorDeployment = {
  /** URI associated with a signal map's monitor deployment. */
  detailsUri: string;
  status: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulMonitorDeploymentSchema: Schema<SuccessfulMonitorDeployment> =
  s.object<SuccessfulMonitorDeployment>(
    {
      detailsUri: s.string(),
      status: statusSchema,
      _keysMap: {
        detailsUri: "DetailsUri",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
