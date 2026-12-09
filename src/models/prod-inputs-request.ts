import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputDestinationRequestSchema, type InputDestinationRequest } from "./input-destination-request.js";
import { inputDeviceSettingsSchema, type InputDeviceSettings } from "./input-device-settings.js";
import { inputNetworkLocationSchema, type InputNetworkLocation } from "./input-network-location.js";
import { inputSourceRequestSchema, type InputSourceRequest } from "./input-source-request.js";
import { inputVpcRequestSchema, type InputVpcRequest } from "./input-vpc-request.js";
import { mediaConnectFlowRequestSchema, type MediaConnectFlowRequest } from "./media-connect-flow-request.js";
import {
  multicastSettingsCreateRequestSchema,
  type MulticastSettingsCreateRequest,
} from "./multicast-settings-create-request.js";
import { routerSettingsSchema, type RouterSettings } from "./router-settings.js";
import {
  smpte2110ReceiverGroupSettingsSchema,
  type Smpte2110ReceiverGroupSettings,
} from "./smpte2110-receiver-group-settings.js";
import { srtSettingsRequestSchema, type SrtSettingsRequest } from "./srt-settings-request.js";
import { typeSchema, type Type } from "./type.js";

export type ProdInputsRequest = {
  /** Destination settings for PUSH type inputs. */
  destinations?: InputDestinationRequest[];
  /** Settings for the devices. */
  inputDevices?: InputDeviceSettings[];
  /** A list of security groups referenced by IDs to attach to the input. */
  inputSecurityGroups?: string[];
  /**
   * A list of the MediaConnect Flows that you want to use in this input. You can specify as few as
   * one Flow and presently, as many as two. The only requirement is when you have more than one is
   * that each Flow is in a separate Availability Zone as this ensures your EML input is redundant
   * to AZ issues.
   */
  mediaConnectFlows?: MediaConnectFlowRequest[];
  /** Name of the input. */
  name?: string;
  /**
   * Unique identifier of the request to ensure the request is handled exactly once in case of
   * retries.
   */
  requestId?: string;
  /** The Amazon Resource Name (ARN) of the role this input assumes during and after creation. */
  roleArn?: string;
  /**
   * The source URLs for a PULL-type input. Every PULL type input needs exactly two source URLs for
   * redundancy. Only specify sources for PULL type Inputs. Leave Destinations empty.
   */
  sources?: InputSourceRequest[];
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  type?: Type;
  vpc?: InputVpcRequest;
  srtSettings?: SrtSettingsRequest;
  /**
   * The location of this input. AWS, for an input existing in the AWS Cloud, On-Prem for an input
   * in a customer network.
   */
  inputNetworkLocation?: InputNetworkLocation;
  multicastSettings?: MulticastSettingsCreateRequest;
  smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings;
  sdiSources?: string[];
  routerSettings?: RouterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputsRequestSchema: Schema<ProdInputsRequest> = s.object<ProdInputsRequest>(
  {
    destinations: s.optional(s.array(s.lazy(() => inputDestinationRequestSchema))),
    inputDevices: s.optional(s.array(s.lazy(() => inputDeviceSettingsSchema))),
    inputSecurityGroups: s.optional(s.array(s.string())),
    mediaConnectFlows: s.optional(s.array(s.lazy(() => mediaConnectFlowRequestSchema))),
    name: s.optional(s.string()),
    requestId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => inputSourceRequestSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    type: s.optional(s.lazy(() => typeSchema)),
    vpc: s.optional(s.lazy(() => inputVpcRequestSchema)),
    srtSettings: s.optional(s.lazy(() => srtSettingsRequestSchema)),
    inputNetworkLocation: s.optional(s.lazy(() => inputNetworkLocationSchema)),
    multicastSettings: s.optional(s.lazy(() => multicastSettingsCreateRequestSchema)),
    smpte2110ReceiverGroupSettings: s.optional(s.lazy(() => smpte2110ReceiverGroupSettingsSchema)),
    sdiSources: s.optional(s.array(s.string())),
    routerSettings: s.optional(s.lazy(() => routerSettingsSchema)),
    _keysMap: {
      destinations: "Destinations",
      inputDevices: "InputDevices",
      inputSecurityGroups: "InputSecurityGroups",
      mediaConnectFlows: "MediaConnectFlows",
      name: "Name",
      requestId: "RequestId",
      roleArn: "RoleArn",
      sources: "Sources",
      tags: "Tags",
      type: "Type",
      vpc: "Vpc",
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
