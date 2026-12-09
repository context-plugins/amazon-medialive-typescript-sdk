import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anywhereSettingsSchema, type AnywhereSettings } from "./anywhere-settings.js";
import { cdiInputSpecificationSchema, type CdiInputSpecification } from "./cdi-input-specification.js";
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
  maintenanceUpdateSettingsSchema,
  type MaintenanceUpdateSettings,
} from "./maintenance-update-settings.js";
import { outputDestinationSchema, type OutputDestination } from "./output-destination.js";
import { specialRouterSettingsSchema, type SpecialRouterSettings } from "./special-router-settings.js";

export type ProdChannelsRequestUpdateChannel = {
  cdiInputSpecification?: CdiInputSpecification;
  /** A list of output destinations for this channel. */
  destinations?: OutputDestination[];
  encoderSettings?: EncoderSettings;
  inputAttachments?: InputAttachment[];
  inputSpecification?: InputSpecification;
  /** The log level to write to CloudWatch Logs. */
  logLevel?: LogLevelProdChannelsRequest;
  maintenance?: MaintenanceUpdateSettings;
  /** The name of the channel. */
  name?: string;
  /**
   * An optional Amazon Resource Name (ARN) of the role to assume when running the Channel. If you
   * do not specify this on an update call but the role was previously set that role will be
   * removed.
   */
  roleArn?: string;
  channelEngineVersion?: ChannelEngineVersionRequest;
  dryRun?: boolean;
  anywhereSettings?: AnywhereSettings;
  linkedChannelSettings?: LinkedChannelSettings;
  /** A list of IDs for all the Input Security Groups attached to the channel. */
  channelSecurityGroups?: string[];
  inferenceSettings?: InferenceSettings;
  specialRouterSettings?: SpecialRouterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodChannelsRequestUpdateChannelSchema: Schema<ProdChannelsRequestUpdateChannel> =
  s.object<ProdChannelsRequestUpdateChannel>(
    {
      cdiInputSpecification: s.optional(s.lazy(() => cdiInputSpecificationSchema)),
      destinations: s.optional(s.array(s.lazy(() => outputDestinationSchema))),
      encoderSettings: s.optional(s.lazy(() => encoderSettingsSchema)),
      inputAttachments: s.optional(s.array(s.lazy(() => inputAttachmentSchema))),
      inputSpecification: s.optional(s.lazy(() => inputSpecificationSchema)),
      logLevel: s.optional(s.lazy(() => logLevelProdChannelsRequestSchema)),
      maintenance: s.optional(s.lazy(() => maintenanceUpdateSettingsSchema)),
      name: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      channelEngineVersion: s.optional(s.lazy(() => channelEngineVersionRequestSchema)),
      dryRun: s.optional(s.boolean()),
      anywhereSettings: s.optional(s.lazy(() => anywhereSettingsSchema)),
      linkedChannelSettings: s.optional(s.lazy(() => linkedChannelSettingsSchema)),
      channelSecurityGroups: s.optional(s.array(s.string())),
      inferenceSettings: s.optional(s.lazy(() => inferenceSettingsSchema)),
      specialRouterSettings: s.optional(s.lazy(() => specialRouterSettingsSchema)),
      _keysMap: {
        cdiInputSpecification: "CdiInputSpecification",
        destinations: "Destinations",
        encoderSettings: "EncoderSettings",
        inputAttachments: "InputAttachments",
        inputSpecification: "InputSpecification",
        logLevel: "LogLevel",
        maintenance: "Maintenance",
        name: "Name",
        roleArn: "RoleArn",
        channelEngineVersion: "ChannelEngineVersion",
        dryRun: "DryRun",
        anywhereSettings: "AnywhereSettings",
        linkedChannelSettings: "LinkedChannelSettings",
        channelSecurityGroups: "ChannelSecurityGroups",
        inferenceSettings: "InferenceSettings",
        specialRouterSettings: "SpecialRouterSettings",
      },
    },
    { additionalProperties: s.json() },
  );
