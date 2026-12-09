import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaResourceSchema, type MediaResource } from "./media-resource.js";
import { monitorDeploymentSchema, type MonitorDeployment } from "./monitor-deployment.js";
import { statusCreateinprogressSchema, type StatusCreateinprogress } from "./status-createinprogress.js";
import {
  successfulMonitorDeploymentSchema,
  type SuccessfulMonitorDeployment,
} from "./successful-monitor-deployment.js";

export type StartDeleteMonitorDeploymentResponse = {
  /** A signal map's ARN (Amazon Resource Name) */
  arn?: string;
  cloudWatchAlarmTemplateGroupIds?: string[];
  createdAt?: Date;
  /** A resource's optional description. */
  description?: string;
  /** A top-level supported AWS resource ARN to discovery a signal map from. */
  discoveryEntryPointArn?: string;
  /** Error message associated with a failed creation or failed update attempt of a signal map. */
  errorMessage?: string;
  eventBridgeRuleTemplateGroupIds?: string[];
  failedMediaResourceMap?: Record<string, MediaResource>;
  /** A signal map's id. */
  id?: string;
  lastDiscoveredAt?: Date;
  lastSuccessfulMonitorDeployment?: SuccessfulMonitorDeployment;
  mediaResourceMap?: Record<string, MediaResource>;
  modifiedAt?: Date;
  /** If true, there are pending monitor changes for this signal map that can be deployed. */
  monitorChangesPendingDeployment?: boolean;
  monitorDeployment?: MonitorDeployment;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  status?: StatusCreateinprogress;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDeleteMonitorDeploymentResponseSchema: Schema<StartDeleteMonitorDeploymentResponse> =
  s.object<StartDeleteMonitorDeploymentResponse>(
    {
      arn: s.optional(s.string()),
      cloudWatchAlarmTemplateGroupIds: s.optional(s.array(s.string())),
      createdAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      discoveryEntryPointArn: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      eventBridgeRuleTemplateGroupIds: s.optional(s.array(s.string())),
      failedMediaResourceMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => mediaResourceSchema),
        ),
      ),
      id: s.optional(s.string()),
      lastDiscoveredAt: s.optional(s.dateTime()),
      lastSuccessfulMonitorDeployment: s.optional(s.lazy(() => successfulMonitorDeploymentSchema)),
      mediaResourceMap: s.optional(
        s.record(
          s.string(),
          s.lazy(() => mediaResourceSchema),
        ),
      ),
      modifiedAt: s.optional(s.dateTime()),
      monitorChangesPendingDeployment: s.optional(s.boolean()),
      monitorDeployment: s.optional(s.lazy(() => monitorDeploymentSchema)),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreateinprogressSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        cloudWatchAlarmTemplateGroupIds: "CloudWatchAlarmTemplateGroupIds",
        createdAt: "CreatedAt",
        description: "Description",
        discoveryEntryPointArn: "DiscoveryEntryPointArn",
        errorMessage: "ErrorMessage",
        eventBridgeRuleTemplateGroupIds: "EventBridgeRuleTemplateGroupIds",
        failedMediaResourceMap: "FailedMediaResourceMap",
        id: "Id",
        lastDiscoveredAt: "LastDiscoveredAt",
        lastSuccessfulMonitorDeployment: "LastSuccessfulMonitorDeployment",
        mediaResourceMap: "MediaResourceMap",
        modifiedAt: "ModifiedAt",
        monitorChangesPendingDeployment: "MonitorChangesPendingDeployment",
        monitorDeployment: "MonitorDeployment",
        name: "Name",
        status: "Status",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
