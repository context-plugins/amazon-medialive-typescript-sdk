import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorDeploymentStatusSchema, type MonitorDeploymentStatus } from "./monitor-deployment-status.js";
import { statusCreateinprogressSchema, type StatusCreateinprogress } from "./status-createinprogress.js";

export type SignalMapSummary = {
  /** A signal map's ARN (Amazon Resource Name) */
  arn: string;
  createdAt: Date;
  /** A resource's optional description. */
  description?: string;
  /** A signal map's id. */
  id: string;
  modifiedAt?: Date;
  monitorDeploymentStatus: MonitorDeploymentStatus;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name: string;
  status: StatusCreateinprogress;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signalMapSummarySchema: Schema<SignalMapSummary> = s.object<SignalMapSummary>(
  {
    arn: s.string(),
    createdAt: s.dateTime(),
    description: s.optional(s.string()),
    id: s.string(),
    modifiedAt: s.optional(s.dateTime()),
    monitorDeploymentStatus: monitorDeploymentStatusSchema,
    name: s.string(),
    status: statusCreateinprogressSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      arn: "Arn",
      createdAt: "CreatedAt",
      description: "Description",
      id: "Id",
      modifiedAt: "ModifiedAt",
      monitorDeploymentStatus: "MonitorDeploymentStatus",
      name: "Name",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
