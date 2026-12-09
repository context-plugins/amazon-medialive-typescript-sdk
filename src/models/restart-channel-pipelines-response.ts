import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cdiInputSpecificationSchema, type CdiInputSpecification } from "./cdi-input-specification.js";
import { channelClassSchema, type ChannelClass } from "./channel-class.js";
import { channelEgressEndpointSchema, type ChannelEgressEndpoint } from "./channel-egress-endpoint.js";
import {
  channelEngineVersionResponseSchema,
  type ChannelEngineVersionResponse,
} from "./channel-engine-version-response.js";
import {
  describeAnywhereSettingsSchema,
  type DescribeAnywhereSettings,
} from "./describe-anywhere-settings.js";
import {
  describeInferenceSettingsSchema,
  type DescribeInferenceSettings,
} from "./describe-inference-settings.js";
import {
  describeLinkedChannelSettingsSchema,
  type DescribeLinkedChannelSettings,
} from "./describe-linked-channel-settings.js";
import { encoderSettingsSchema, type EncoderSettings } from "./encoder-settings.js";
import { inputAttachmentSchema, type InputAttachment } from "./input-attachment.js";
import { inputSpecificationSchema, type InputSpecification } from "./input-specification.js";
import { logLevelEnumSchema, type LogLevelEnum } from "./log-level-enum.js";
import { maintenanceStatusSchema, type MaintenanceStatus } from "./maintenance-status.js";
import { outputDestinationSchema, type OutputDestination } from "./output-destination.js";
import { pipelineDetailSchema, type PipelineDetail } from "./pipeline-detail.js";
import { stateCreatingSchema, type StateCreating } from "./state-creating.js";
import {
  vpcOutputSettingsDescriptionSchema,
  type VpcOutputSettingsDescription,
} from "./vpc-output-settings-description.js";

export type RestartChannelPipelinesResponse = {
  /** The unique arn of the channel. */
  arn?: string;
  cdiInputSpecification?: CdiInputSpecification;
  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a
   * channel with one pipeline.
   */
  channelClass?: ChannelClass;
  /**
   * A list of destinations of the channel. For UDP outputs, there is one destination per output.
   * For other types (HLS, for example), there is one destination per packager.
   */
  destinations?: OutputDestination[];
  /** The endpoints where outgoing connections initiate from */
  egressEndpoints?: ChannelEgressEndpoint[];
  encoderSettings?: EncoderSettings;
  /** The unique id of the channel. */
  id?: string;
  /** List of input attachments for channel. */
  inputAttachments?: InputAttachment[];
  inputSpecification?: InputSpecification;
  /** The log level being written to CloudWatch Logs. */
  logLevel?: LogLevelEnum;
  maintenance?: MaintenanceStatus;
  /** The time in milliseconds by when the PVRE restart must occur. */
  maintenanceStatus?: string;
  /** The name of the channel. (user-mutable) */
  name?: string;
  /** Runtime details for the pipelines of a running channel. */
  pipelineDetails?: PipelineDetail[];
  /** The number of currently healthy pipelines. */
  pipelinesRunningCount?: number;
  /** The Amazon Resource Name (ARN) of the role assumed when running the Channel. */
  roleArn?: string;
  state?: StateCreating;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  vpc?: VpcOutputSettingsDescription;
  anywhereSettings?: DescribeAnywhereSettings;
  channelEngineVersion?: ChannelEngineVersionResponse;
  linkedChannelSettings?: DescribeLinkedChannelSettings;
  /** A list of IDs for all the Input Security Groups attached to the channel. */
  channelSecurityGroups?: string[];
  inferenceSettings?: DescribeInferenceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restartChannelPipelinesResponseSchema: Schema<RestartChannelPipelinesResponse> =
  s.object<RestartChannelPipelinesResponse>(
    {
      arn: s.optional(s.string()),
      cdiInputSpecification: s.optional(s.lazy(() => cdiInputSpecificationSchema)),
      channelClass: s.optional(s.lazy(() => channelClassSchema)),
      destinations: s.optional(s.array(s.lazy(() => outputDestinationSchema))),
      egressEndpoints: s.optional(s.array(s.lazy(() => channelEgressEndpointSchema))),
      encoderSettings: s.optional(s.lazy(() => encoderSettingsSchema)),
      id: s.optional(s.string()),
      inputAttachments: s.optional(s.array(s.lazy(() => inputAttachmentSchema))),
      inputSpecification: s.optional(s.lazy(() => inputSpecificationSchema)),
      logLevel: s.optional(s.lazy(() => logLevelEnumSchema)),
      maintenance: s.optional(s.lazy(() => maintenanceStatusSchema)),
      maintenanceStatus: s.optional(s.string()),
      name: s.optional(s.string()),
      pipelineDetails: s.optional(s.array(s.lazy(() => pipelineDetailSchema))),
      pipelinesRunningCount: s.optional(s.int()),
      roleArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateCreatingSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      vpc: s.optional(s.lazy(() => vpcOutputSettingsDescriptionSchema)),
      anywhereSettings: s.optional(s.lazy(() => describeAnywhereSettingsSchema)),
      channelEngineVersion: s.optional(s.lazy(() => channelEngineVersionResponseSchema)),
      linkedChannelSettings: s.optional(s.lazy(() => describeLinkedChannelSettingsSchema)),
      channelSecurityGroups: s.optional(s.array(s.string())),
      inferenceSettings: s.optional(s.lazy(() => describeInferenceSettingsSchema)),
      _keysMap: {
        arn: "Arn",
        cdiInputSpecification: "CdiInputSpecification",
        channelClass: "ChannelClass",
        destinations: "Destinations",
        egressEndpoints: "EgressEndpoints",
        encoderSettings: "EncoderSettings",
        id: "Id",
        inputAttachments: "InputAttachments",
        inputSpecification: "InputSpecification",
        logLevel: "LogLevel",
        maintenance: "Maintenance",
        maintenanceStatus: "MaintenanceStatus",
        name: "Name",
        pipelineDetails: "PipelineDetails",
        pipelinesRunningCount: "PipelinesRunningCount",
        roleArn: "RoleArn",
        state: "State",
        tags: "Tags",
        vpc: "Vpc",
        anywhereSettings: "AnywhereSettings",
        channelEngineVersion: "ChannelEngineVersion",
        linkedChannelSettings: "LinkedChannelSettings",
        channelSecurityGroups: "ChannelSecurityGroups",
        inferenceSettings: "InferenceSettings",
      },
    },
    { additionalProperties: s.json() },
  );
