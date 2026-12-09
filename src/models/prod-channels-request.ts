import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anywhereSettingsSchema, type AnywhereSettings } from "./anywhere-settings.js";
import { cdiInputSpecificationSchema, type CdiInputSpecification } from "./cdi-input-specification.js";
import { channelClassSchema, type ChannelClass } from "./channel-class.js";
import {
  channelEngineVersionRequestSchema,
  type ChannelEngineVersionRequest,
} from "./channel-engine-version-request.js";
import { encoderSettingsSchema, type EncoderSettings } from "./encoder-settings.js";
import { inferenceSettingsSchema, type InferenceSettings } from "./inference-settings.js";
import { inputAttachmentSchema, type InputAttachment } from "./input-attachment.js";
import { inputSpecificationSchema, type InputSpecification } from "./input-specification.js";
import { linkedChannelSettingsSchema, type LinkedChannelSettings } from "./linked-channel-settings.js";
import {
  logLevelProdChannelsRequestSchema,
  type LogLevelProdChannelsRequest,
} from "./log-level-prod-channels-request.js";
import {
  maintenanceCreateSettingsSchema,
  type MaintenanceCreateSettings,
} from "./maintenance-create-settings.js";
import { outputDestinationSchema, type OutputDestination } from "./output-destination.js";
import { vpcOutputSettingsSchema, type VpcOutputSettings } from "./vpc-output-settings.js";

export type ProdChannelsRequest = {
  cdiInputSpecification?: CdiInputSpecification;
  /**
   * The class for this channel. STANDARD for a channel with two pipelines or SINGLE_PIPELINE for a
   * channel with one pipeline.
   */
  channelClass?: ChannelClass;
  destinations?: OutputDestination[];
  encoderSettings?: EncoderSettings;
  /** List of input attachments for channel. */
  inputAttachments?: InputAttachment[];
  inputSpecification?: InputSpecification;
  /** The log level to write to CloudWatch Logs. */
  logLevel?: LogLevelProdChannelsRequest;
  maintenance?: MaintenanceCreateSettings;
  /** Name of channel. */
  name?: string;
  /**
   * Unique request ID to be specified. This is needed to prevent retries from creating multiple
   * resources.
   */
  requestId?: string;
  /** Deprecated field that's only usable by whitelisted customers. */
  reserved?: string;
  /** An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. */
  roleArn?: string;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  vpc?: VpcOutputSettings;
  anywhereSettings?: AnywhereSettings;
  channelEngineVersion?: ChannelEngineVersionRequest;
  dryRun?: boolean;
  linkedChannelSettings?: LinkedChannelSettings;
  /** A list of IDs for all the Input Security Groups attached to the channel. */
  channelSecurityGroups?: string[];
  inferenceSettings?: InferenceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodChannelsRequestSchema: Schema<ProdChannelsRequest> = s.object<ProdChannelsRequest>(
  {
    cdiInputSpecification: s.optional(s.lazy(() => cdiInputSpecificationSchema)),
    channelClass: s.optional(s.lazy(() => channelClassSchema)),
    destinations: s.optional(s.array(s.lazy(() => outputDestinationSchema))),
    encoderSettings: s.optional(s.lazy(() => encoderSettingsSchema)),
    inputAttachments: s.optional(s.array(s.lazy(() => inputAttachmentSchema))),
    inputSpecification: s.optional(s.lazy(() => inputSpecificationSchema)),
    logLevel: s.optional(s.lazy(() => logLevelProdChannelsRequestSchema)),
    maintenance: s.optional(s.lazy(() => maintenanceCreateSettingsSchema)),
    name: s.optional(s.string()),
    requestId: s.optional(s.string()),
    reserved: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    vpc: s.optional(s.lazy(() => vpcOutputSettingsSchema)),
    anywhereSettings: s.optional(s.lazy(() => anywhereSettingsSchema)),
    channelEngineVersion: s.optional(s.lazy(() => channelEngineVersionRequestSchema)),
    dryRun: s.optional(s.boolean()),
    linkedChannelSettings: s.optional(s.lazy(() => linkedChannelSettingsSchema)),
    channelSecurityGroups: s.optional(s.array(s.string())),
    inferenceSettings: s.optional(s.lazy(() => inferenceSettingsSchema)),
    _keysMap: {
      cdiInputSpecification: "CdiInputSpecification",
      channelClass: "ChannelClass",
      destinations: "Destinations",
      encoderSettings: "EncoderSettings",
      inputAttachments: "InputAttachments",
      inputSpecification: "InputSpecification",
      logLevel: "LogLevel",
      maintenance: "Maintenance",
      name: "Name",
      requestId: "RequestId",
      reserved: "Reserved",
      roleArn: "RoleArn",
      tags: "Tags",
      vpc: "Vpc",
      anywhereSettings: "AnywhereSettings",
      channelEngineVersion: "ChannelEngineVersion",
      dryRun: "DryRun",
      linkedChannelSettings: "LinkedChannelSettings",
      channelSecurityGroups: "ChannelSecurityGroups",
      inferenceSettings: "InferenceSettings",
    },
  },
  { additionalProperties: s.json() },
);
