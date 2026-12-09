import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputDestinationRequestSchema, type InputDestinationRequest } from "./input-destination-request.js";
import { inputDeviceRequestSchema, type InputDeviceRequest } from "./input-device-request.js";
import { inputSourceRequestSchema, type InputSourceRequest } from "./input-source-request.js";
import { mediaConnectFlowRequestSchema, type MediaConnectFlowRequest } from "./media-connect-flow-request.js";
import {
  multicastSettingsUpdateRequestSchema,
  type MulticastSettingsUpdateRequest,
} from "./multicast-settings-update-request.js";
import {
  smpte2110ReceiverGroupSettingsSchema,
  type Smpte2110ReceiverGroupSettings,
} from "./smpte2110-receiver-group-settings.js";
import { specialRouterSettingsSchema, type SpecialRouterSettings } from "./special-router-settings.js";
import { srtSettingsRequestSchema, type SrtSettingsRequest } from "./srt-settings-request.js";

export type ProdInputsRequestUpdateInput = {
  /** Destination settings for PUSH type inputs. */
  destinations?: InputDestinationRequest[];
  /** Settings for the devices. */
  inputDevices?: InputDeviceRequest[];
  /** A list of security groups referenced by IDs to attach to the input. */
  inputSecurityGroups?: string[];
  /**
   * A list of the MediaConnect Flow ARNs that you want to use as the source of the input. You can
   * specify as few as one Flow and presently, as many as two. The only requirement is when you have
   * more than one is that each Flow is in a separate Availability Zone as this ensures your EML
   * input is redundant to AZ issues.
   */
  mediaConnectFlows?: MediaConnectFlowRequest[];
  /** Name of the input. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the role this input assumes during and after creation. */
  roleArn?: string;
  /**
   * The source URLs for a PULL-type input. Every PULL type input needs exactly two source URLs for
   * redundancy. Only specify sources for PULL type Inputs. Leave Destinations empty.
   */
  sources?: InputSourceRequest[];
  srtSettings?: SrtSettingsRequest;
  multicastSettings?: MulticastSettingsUpdateRequest;
  smpte2110ReceiverGroupSettings?: Smpte2110ReceiverGroupSettings;
  sdiSources?: string[];
  specialRouterSettings?: SpecialRouterSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputsRequestUpdateInputSchema: Schema<ProdInputsRequestUpdateInput> =
  s.object<ProdInputsRequestUpdateInput>(
    {
      destinations: s.optional(s.array(s.lazy(() => inputDestinationRequestSchema))),
      inputDevices: s.optional(s.array(s.lazy(() => inputDeviceRequestSchema))),
      inputSecurityGroups: s.optional(s.array(s.string())),
      mediaConnectFlows: s.optional(s.array(s.lazy(() => mediaConnectFlowRequestSchema))),
      name: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      sources: s.optional(s.array(s.lazy(() => inputSourceRequestSchema))),
      srtSettings: s.optional(s.lazy(() => srtSettingsRequestSchema)),
      multicastSettings: s.optional(s.lazy(() => multicastSettingsUpdateRequestSchema)),
      smpte2110ReceiverGroupSettings: s.optional(s.lazy(() => smpte2110ReceiverGroupSettingsSchema)),
      sdiSources: s.optional(s.array(s.string())),
      specialRouterSettings: s.optional(s.lazy(() => specialRouterSettingsSchema)),
      _keysMap: {
        destinations: "Destinations",
        inputDevices: "InputDevices",
        inputSecurityGroups: "InputSecurityGroups",
        mediaConnectFlows: "MediaConnectFlows",
        name: "Name",
        roleArn: "RoleArn",
        sources: "Sources",
        srtSettings: "SrtSettings",
        multicastSettings: "MulticastSettings",
        smpte2110ReceiverGroupSettings: "Smpte2110ReceiverGroupSettings",
        sdiSources: "SdiSources",
        specialRouterSettings: "SpecialRouterSettings",
      },
    },
    { additionalProperties: s.json() },
  );
