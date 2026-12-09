import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputClassSchema, type InputClass } from "./input-class.js";
import { inputDestinationSchema, type InputDestination } from "./input-destination.js";
import { inputDeviceSettingsSchema, type InputDeviceSettings } from "./input-device-settings.js";
import { inputNetworkLocationSchema, type InputNetworkLocation } from "./input-network-location.js";
import { inputSourceTypeSchema, type InputSourceType } from "./input-source-type.js";
import { inputSourceSchema, type InputSource } from "./input-source.js";
import { mediaConnectFlowSchema, type MediaConnectFlow } from "./media-connect-flow.js";
import { multicastSettingsSchema, type MulticastSettings } from "./multicast-settings.js";
import {
  routerInputSettingsAwsElementalMediaLiveProdApiSchema,
  type RouterInputSettingsAwsElementalMediaLiveProdApi,
} from "./router-input-settings-aws-elemental-media-live-prod-api.js";
import {
  smpte2110ReceiverGroupSettingsSchema,
  type Smpte2110ReceiverGroupSettings,
} from "./smpte2110-receiver-group-settings.js";
import { srtSettingsSchema, type SrtSettings } from "./srt-settings.js";
import { stateCreatingDetachedSchema, type StateCreatingDetached } from "./state-creating-detached.js";
import { typeSchema, type Type } from "./type.js";

export type InputAwsElementalMediaLiveProdApi = {
  /** The Unique ARN of the input (generated, immutable). */
  arn?: string;
  /**
   * A list of channel IDs that that input is attached to (currently an input can only be attached
   * to one channel).
   */
  attachedChannels?: string[];
  /** A list of the destinations of the input (PUSH-type). */
  destinations?: InputDestination[];
  /** The generated ID of the input (unique for user account, immutable). */
  id?: string;
  /**
   * STANDARD - MediaLive expects two sources to be connected to this input. If the channel is also
   * STANDARD, both sources will be ingested. If the channel is SINGLE_PIPELINE, only the first
   * source will be ingested; the second source will always be ignored, even if the first source
   * fails. SINGLE_PIPELINE - You can connect only one source to this input. If the ChannelClass is
   * also SINGLE_PIPELINE, this value is valid. If the ChannelClass is STANDARD, this value is not
   * valid because the channel requires two sources in the input.
   */
  inputClass?: InputClass;
  /** Settings for the input devices. */
  inputDevices?: InputDeviceSettings[];
  /** A list of IDs for all Inputs which are partners of this one. */
  inputPartnerIds?: string[];
  /**
   * Certain pull input sources can be dynamic, meaning that they can have their URL's dynamically
   * changes during input switch actions. Presently, this functionality only works with MP4_FILE and
   * TS_FILE inputs.
   */
  inputSourceType?: InputSourceType;
  /** A list of MediaConnect Flows for this input. */
  mediaConnectFlows?: MediaConnectFlow[];
  /** The user-assigned name (This is a mutable value). */
  name?: string;
  /** The Amazon Resource Name (ARN) of the role this input assumes during and after creation. */
  roleArn?: string;
  /** A list of IDs for all the Input Security Groups attached to the input. */
  securityGroups?: string[];
  /** A list of the sources of the input (PULL-type). */
  sources?: InputSource[];
  state?: StateCreatingDetached;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  type?: Type;
  srtSettings?: SrtSettings;
  /**
   * The location of this input. AWS, for an input existing in the AWS Cloud, On-Prem for an input
   * in a customer network.
   */
  inputNetworkLocation?: InputNetworkLocation;
  multicastSettings?: MulticastSettings;
  smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings;
  sdiSources?: string[];
  routerSettings?: RouterInputSettingsAwsElementalMediaLiveProdApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputAwsElementalMediaLiveProdApiSchema: Schema<InputAwsElementalMediaLiveProdApi> =
  s.object<InputAwsElementalMediaLiveProdApi>(
    {
      arn: s.optional(s.string()),
      attachedChannels: s.optional(s.array(s.string())),
      destinations: s.optional(s.array(s.lazy(() => inputDestinationSchema))),
      id: s.optional(s.string()),
      inputClass: s.optional(s.lazy(() => inputClassSchema)),
      inputDevices: s.optional(s.array(s.lazy(() => inputDeviceSettingsSchema))),
      inputPartnerIds: s.optional(s.array(s.string())),
      inputSourceType: s.optional(s.lazy(() => inputSourceTypeSchema)),
      mediaConnectFlows: s.optional(s.array(s.lazy(() => mediaConnectFlowSchema))),
      name: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      securityGroups: s.optional(s.array(s.string())),
      sources: s.optional(s.array(s.lazy(() => inputSourceSchema))),
      state: s.optional(s.lazy(() => stateCreatingDetachedSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      type: s.optional(s.lazy(() => typeSchema)),
      srtSettings: s.optional(s.lazy(() => srtSettingsSchema)),
      inputNetworkLocation: s.optional(s.lazy(() => inputNetworkLocationSchema)),
      multicastSettings: s.optional(s.lazy(() => multicastSettingsSchema)),
      smpte2110ReceiverGroupSettings: s.optional(s.lazy(() => smpte2110ReceiverGroupSettingsSchema)),
      sdiSources: s.optional(s.array(s.string())),
      routerSettings: s.optional(s.lazy(() => routerInputSettingsAwsElementalMediaLiveProdApiSchema)),
      _keysMap: {
        arn: "Arn",
        attachedChannels: "AttachedChannels",
        destinations: "Destinations",
        id: "Id",
        inputClass: "InputClass",
        inputDevices: "InputDevices",
        inputPartnerIds: "InputPartnerIds",
        inputSourceType: "InputSourceType",
        mediaConnectFlows: "MediaConnectFlows",
        name: "Name",
        roleArn: "RoleArn",
        securityGroups: "SecurityGroups",
        sources: "Sources",
        state: "State",
        tags: "Tags",
        type: "Type",
        srtSettings: "SrtSettings",
        inputNetworkLocation: "InputNetworkLocation",
        multicastSettings: "MulticastSettings",
        smpte2110ReceiverGroupSettings: "Smpte2110ReceiverGroupSettings",
        sdiSources: "SdiSources",
        routerSettings: "RouterSettings",
      },
    },
    { additionalProperties: s.json() },
  );
