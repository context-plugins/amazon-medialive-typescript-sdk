import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { targetResourceTypeSchema, type TargetResourceType } from "./target-resource-type.js";
import { treatMissingDataSchema, type TreatMissingData } from "./treat-missing-data.js";

export type ProdCloudwatchAlarmTemplatesRequest = {
  comparisonOperator: ComparisonOperator;
  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the
   * alarm.
   */
  datapointsToAlarm?: number;
  /** A resource's optional description. */
  description?: string;
  /** The number of periods over which data is compared to the specified threshold. */
  evaluationPeriods: number;
  /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
  groupIdentifier: string;
  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   */
  metricName: string;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name: string;
  /** The period, in seconds, over which the specified statistic is applied. */
  period: number;
  statistic: Statistic;
  tags?: Record<string, string>;
  targetResourceType: TargetResourceType;
  /** The threshold value to compare with the specified statistic. */
  threshold: number;
  treatMissingData: TreatMissingData;
  /**
   * An ID that you assign to a create request. This ID ensures idempotency when creating resources.
   */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodCloudwatchAlarmTemplatesRequestSchema: Schema<ProdCloudwatchAlarmTemplatesRequest> =
  s.object<ProdCloudwatchAlarmTemplatesRequest>(
    {
      comparisonOperator: comparisonOperatorSchema,
      datapointsToAlarm: s.optional(s.int()),
      description: s.optional(s.string()),
      evaluationPeriods: s.int(),
      groupIdentifier: s.string(),
      metricName: s.string(),
      name: s.string(),
      period: s.int(),
      statistic: statisticSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      targetResourceType: targetResourceTypeSchema,
      threshold: s.float64(),
      treatMissingData: treatMissingDataSchema,
      requestId: s.optional(s.string()),
      _keysMap: {
        comparisonOperator: "ComparisonOperator",
        datapointsToAlarm: "DatapointsToAlarm",
        description: "Description",
        evaluationPeriods: "EvaluationPeriods",
        groupIdentifier: "GroupIdentifier",
        metricName: "MetricName",
        name: "Name",
        period: "Period",
        statistic: "Statistic",
        tags: "Tags",
        targetResourceType: "TargetResourceType",
        threshold: "Threshold",
        treatMissingData: "TreatMissingData",
        requestId: "RequestId",
      },
    },
    { additionalProperties: s.json() },
  );
