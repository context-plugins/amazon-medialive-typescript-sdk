import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { targetResourceTypeSchema, type TargetResourceType } from "./target-resource-type.js";
import { treatMissingDataSchema, type TreatMissingData } from "./treat-missing-data.js";

export type ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate = {
  comparisonOperator?: ComparisonOperator;
  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the
   * alarm.
   */
  datapointsToAlarm?: number;
  /** A resource's optional description. */
  description?: string;
  /** The number of periods over which data is compared to the specified threshold. */
  evaluationPeriods?: number;
  /** A cloudwatch alarm template group's identifier. Can be either be its id or current name. */
  groupIdentifier?: string;
  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   */
  metricName?: string;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  /** The period, in seconds, over which the specified statistic is applied. */
  period?: number;
  statistic?: Statistic;
  targetResourceType?: TargetResourceType;
  /** The threshold value to compare with the specified statistic. */
  threshold?: number;
  treatMissingData?: TreatMissingData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplateSchema: Schema<ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate> =
  s.object<ProdCloudwatchAlarmTemplatesRequestUpdateCloudWatchAlarmTemplate>(
    {
      comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
      datapointsToAlarm: s.optional(s.int()),
      description: s.optional(s.string()),
      evaluationPeriods: s.optional(s.int()),
      groupIdentifier: s.optional(s.string()),
      metricName: s.optional(s.string()),
      name: s.optional(s.string()),
      period: s.optional(s.int()),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      targetResourceType: s.optional(s.lazy(() => targetResourceTypeSchema)),
      threshold: s.optional(s.float64()),
      treatMissingData: s.optional(s.lazy(() => treatMissingDataSchema)),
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
        targetResourceType: "TargetResourceType",
        threshold: "Threshold",
        treatMissingData: "TreatMissingData",
      },
    },
    { additionalProperties: s.json() },
  );
