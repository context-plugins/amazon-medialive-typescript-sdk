import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdSignalMapsMonitorDeploymentRequest = {
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodSignalMapsMonitorDeploymentRequestSchema: Schema<ProdSignalMapsMonitorDeploymentRequest> =
  s.object<ProdSignalMapsMonitorDeploymentRequest>(
    {
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
