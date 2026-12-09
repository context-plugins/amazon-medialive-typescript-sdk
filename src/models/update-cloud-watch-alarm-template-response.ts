import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { targetResourceTypeSchema, type TargetResourceType } from "./target-resource-type.js";
import { treatMissingDataSchema, type TreatMissingData } from "./treat-missing-data.js";

export type UpdateCloudWatchAlarmTemplateResponse = {
  /** A cloudwatch alarm template's ARN (Amazon Resource Name) */
  arn?: string;
  comparisonOperator?: ComparisonOperator;
  createdAt?: Date;
  /**
   * The number of datapoints within the evaluation period that must be breaching to trigger the
   * alarm.
   */
  datapointsToAlarm?: number;
  /** A resource's optional description. */
  description?: string;
  /** The number of periods over which data is compared to the specified threshold. */
  evaluationPeriods?: number;
  /**
   * A cloudwatch alarm template group's id. AWS provided template groups have ids that start with
   * `aws-`
   */
  groupId?: string;
  /** A cloudwatch alarm template's id. AWS provided templates have ids that start with `aws-` */
  id?: string;
  /**
   * The name of the metric associated with the alarm. Must be compatible with targetResourceType.
   */
  metricName?: string;
  modifiedAt?: Date;
  /**
   * A resource's name. Names must be unique within the scope of a resource type in a specific
   * region.
   */
  name?: string;
  /** The period, in seconds, over which the specified statistic is applied. */
  period?: number;
  statistic?: Statistic;
  tags?: Record<string, string>;
  targetResourceType?: TargetResourceType;
  /** The threshold value to compare with the specified statistic. */
  threshold?: number;
  treatMissingData?: TreatMissingData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCloudWatchAlarmTemplateResponseSchema: Schema<UpdateCloudWatchAlarmTemplateResponse> =
  s.object<UpdateCloudWatchAlarmTemplateResponse>(
    {
      arn: s.optional(s.string()),
      comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
      createdAt: s.optional(s.dateTime()),
      datapointsToAlarm: s.optional(s.int()),
      description: s.optional(s.string()),
      evaluationPeriods: s.optional(s.int()),
      groupId: s.optional(s.string()),
      id: s.optional(s.string()),
      metricName: s.optional(s.string()),
      modifiedAt: s.optional(s.dateTime()),
      name: s.optional(s.string()),
      period: s.optional(s.int()),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      targetResourceType: s.optional(s.lazy(() => targetResourceTypeSchema)),
      threshold: s.optional(s.float64()),
      treatMissingData: s.optional(s.lazy(() => treatMissingDataSchema)),
      _keysMap: {
        arn: "Arn",
        comparisonOperator: "ComparisonOperator",
        createdAt: "CreatedAt",
        datapointsToAlarm: "DatapointsToAlarm",
        description: "Description",
        evaluationPeriods: "EvaluationPeriods",
        groupId: "GroupId",
        id: "Id",
        metricName: "MetricName",
        modifiedAt: "ModifiedAt",
        name: "Name",
        period: "Period",
        statistic: "Statistic",
        tags: "Tags",
        targetResourceType: "TargetResourceType",
        threshold: "Threshold",
        treatMissingData: "TreatMissingData",
      },
    },
    { additionalProperties: s.json() },
  );
